/**
 * What a lambda keeps beside its versions - its workspace, its database and
 * its secrets - and whether it has each. Data belongs to the lambda, shared by
 * every version; a feature works on a copy, which the calls of the workspace,
 * the database and the secrets reach given the feature's key.
 */

import { base, request, scope } from './client';

export interface WorkspaceEntry {
  path: string;
  size: number;
  modified: string;
}

export interface WorkspaceListing {
  files: WorkspaceEntry[];
  folders: string[];
  /** The room the files and folders take, counted in blocks of 4 KB as the quota is. */
  usedBytes: number;
  quotaBytes: number;
  /** Whether the owner left the workspace switched on; off, it holds nothing. */
  enabled: boolean;
}

/**
 * One kind of data a lambda can keep. Data belongs to the lambda rather than
 * to a version: every version shares it, and deploying or rolling back leaves
 * it alone. The database, the workspace and the secrets so far; a kind that
 * comes later is listed the same way.
 */
export interface DataStore {
  /** Which kind: "database", the records the lambda keeps, "workspace", the files it reads and writes, or "secrets". */
  kind: string;
  enabled: boolean;
  /** Whether a lambda has it until its owner decides. */
  default: boolean;
  /** When the owner last switched it; absent while it is as it came. */
  changed?: string | null;
  /** What it holds: tables, for the database; files, for the workspace; values, for the secrets. */
  items: number;
  /** The room that takes, for a kind counted in room. */
  usedBytes: number;
  /**
   * How far it may grow, for a kind counted in room: the room of the
   * lambda's data, which the database and the workspace share, less what the
   * other takes.
   */
  quotaBytes: number;
  /** How many things it may hold, for a kind counted in things. */
  maxItems?: number | null;
}

/** One column of a table in a lambda's database. */
export interface DatabaseColumn {
  name: string;
  /** The type it was declared with, as written; SQLite does not insist on it. */
  type: string;
  notNull: boolean;
  primaryKey: boolean;
  default?: string | null;
}

/** One table or view of a lambda's database. */
export interface DatabaseTable {
  name: string;
  kind: 'table' | 'view';
  /** Absent where counting them took too long. */
  rows?: number | null;
  columns: DatabaseColumn[];
  /** Whether it is the history Evolve keeps of the migrations it applied, rather than records of the app. */
  migrations: boolean;
}

/** The database of a lambda, or of a draft's copy of it. */
export interface DatabaseInfo {
  enabled: boolean;
  usedBytes: number;
  quotaBytes: number;
  tables: DatabaseTable[];
  /** Whether the code connects to it. */
  used: boolean;
}

/**
 * A value in a row: a number, text or nothing - an integer beyond what a
 * JavaScript number holds exactly as text, a long text cut short with its
 * length, bytes by their length.
 */
export type DatabaseValue = null | number | string | { text: string; length: number } | { blob: number };

/** A page of the rows of a table. */
export interface DatabaseRows {
  table: string;
  columns: DatabaseColumn[];
  rows: DatabaseValue[][];
  total: number;
  offset: number;
  limit: number;
  /** The column they are sorted by; absent for the order they were written in. */
  order?: string | null;
  descending: boolean;
}

/** One secret, as anybody but the lambda sees it: never its value. */
export interface Secret {
  name: string;
  created: string;
  changed: string;
  /** Whether the code reads it by that name. */
  used: boolean;
}

/** The secrets of a lambda, or of a draft's copy of them. */
export interface SecretListing {
  enabled: boolean;
  secrets: Secret[];
  /** Every name the code reads. */
  used: string[];
  /** Names the code reads that have no value yet - and fails without. */
  missing: string[];
  /** Names the code asks about first, and does without. */
  optional: string[];
  limit: number;
}

/**
 * Where the files of a workspace are: the lambda's own at files, a feature's
 * copy at workspace, as the routes name them.
 */
const files = (privateKey: string, feature?: string | null) =>
  `${scope(privateKey, feature)}/${feature ? 'workspace' : 'files'}`;

/*
 * A workspace path travels as one segment with its slashes encoded, so
 * "logs/today.txt" is asked for as "logs%2Ftoday.txt".
 */
const file = (privateKey: string, path: string, feature?: string | null) =>
  `${files(privateKey, feature)}/${encodeURIComponent(path)}`;

export const dataCalls = {
  /** Every kind of data there is, and how the lambda has it. */
  data: (privateKey: string) => request<DataStore[]>(`/lambdas/${privateKey}/data`),

  /** Switches a kind of data on. */
  enableData: (privateKey: string, kind: string) =>
    request<DataStore>(`/lambdas/${privateKey}/data/${encodeURIComponent(kind)}`, { method: 'PUT' }),

  /** Switches a kind of data off, deleting everything it held. */
  disableData: (privateKey: string, kind: string) =>
    request<DataStore>(`/lambdas/${privateKey}/data/${encodeURIComponent(kind)}`, { method: 'DELETE' }),

  /** The workspace of a lambda - or, given a feature, its copy: the files the code reads and writes. */
  workspace: {
    list: (privateKey: string, feature?: string | null) => request<WorkspaceListing>(files(privateKey, feature)),

    read: (privateKey: string, path: string, feature?: string | null) =>
      request<{ path: string; content: string; size: number }>(file(privateKey, path, feature)),

    /** A file as it is, streamed: for a download link, and for anything too large to send as base64. */
    url: (privateKey: string, path: string, feature?: string | null) => `${base}${file(privateKey, path, feature)}/content`,

    /** Sends a file as it is, streamed to the disk however large it is. */
    upload: (privateKey: string, path: string, content: Blob, feature?: string | null) =>
      request<WorkspaceEntry>(`${file(privateKey, path, feature)}/content`, {
        method: 'PUT',
        body: content,
        headers: { 'Content-Type': 'application/octet-stream' },
      }),

    remove: (privateKey: string, path: string, feature?: string | null) =>
      request<void>(file(privateKey, path, feature), { method: 'DELETE' }),

    createFolder: (privateKey: string, path: string, feature?: string | null) =>
      request<WorkspaceListing>(`${scope(privateKey, feature)}/folders/${encodeURIComponent(path)}`, { method: 'PUT' }),
  },

  /**
   * The database of a lambda - or, given a feature, of its copy. Read only:
   * what is in it is written by the lambda.
   */
  database: {
    get: (privateKey: string, feature?: string | null) =>
      request<DatabaseInfo>(`${scope(privateKey, feature)}/database`),

    rows: (privateKey: string, table: string, page: { offset: number; limit: number; order?: string | null; descending: boolean }, feature?: string | null) => {
      const query = new URLSearchParams({ offset: String(page.offset), limit: String(page.limit), descending: String(page.descending) });

      if (page.order) {
        query.set('order', page.order);
      }

      return request<DatabaseRows>(`${scope(privateKey, feature)}/database/tables/${encodeURIComponent(table)}?${query}`);
    },
  },

  /**
   * The secrets of a lambda - or, given a feature, of its copy. A value goes
   * in and never comes out: there is no call that reads one.
   */
  secrets: {
    list: (privateKey: string, feature?: string | null) =>
      request<SecretListing>(`${scope(privateKey, feature)}/secrets`),

    set: (privateKey: string, name: string, value: string, feature?: string | null) =>
      request<Secret>(`${scope(privateKey, feature)}/secrets/${encodeURIComponent(name)}`, {
        method: 'PUT',
        body: JSON.stringify({ value }),
      }),

    remove: (privateKey: string, name: string, feature?: string | null) =>
      request<void>(`${scope(privateKey, feature)}/secrets/${encodeURIComponent(name)}`, { method: 'DELETE' }),
  },
};

import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Clonar',
  title: 'Clonar con Git',
  intro:
    'Trabaja en esta lambda en local con tu propio editor o agente de programación. Cada commit en main se convierte en una versión y cada rama, en un borrador.',
  keyWarning: 'Esta URL contiene tu clave de edición. Cualquiera que la tenga podrá modificar tu app, así que mantenla en privado.',
  draft: (branch) => <>Este borrador corresponde a la rama {branch}.</>,
  pushing: 'Hacer push',
  toMain: (deploy) => <>Hacer push a main guarda una nueva versión sin desplegarla. Añade {deploy} para ponerla en línea al instante.</>,
  toBranch: 'Hacer push de una rama crea o actualiza un borrador con su propia URL de vista previa.',
  agents: (file) => <>Consulta {file} en el repositorio para ver las instrucciones para agentes.</>,
  readOnly: 'Las demos son de solo lectura. Clónala para explorarla en local o crea tu propia copia para hacer cambios.',
  copy: 'Copiar',
  copied: 'Copiado',
};

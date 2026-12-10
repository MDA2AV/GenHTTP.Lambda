import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'Dirección del servidor MCP',
  editorLink: 'Enlace de edición (compártelo solo con tu agente)',
  yourAgent: 'Su agente',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Ejecuta esto una vez en tu terminal. A partir de entonces, Claude Code podrá crear y actualizar apps aquí desde cualquier proyecto.',
    claude: (strong) => (
      <>
        En Claude (web o escritorio), abre {strong('Configuración')}, ve a {strong('Conectores')} y selecciona{' '}
        {strong('Añadir conector personalizado')}. Pega la dirección de arriba y guarda. No hace falta clave de API ni
        iniciar sesión.
      </>
    ),
    cursor: 'Añade esto a tu configuración MCP de Cursor, o al archivo de abajo, y recarga.',
    vscode: 'Guarda esto en tu proyecto y luego inicia el servidor desde la vista MCP de Copilot Chat.',
  },
  elsewhere:
    '¿Usas otra herramienta? Windsurf, Codex, Zed y la mayoría de los demás agentes admiten servidores MCP remotos en su configuración usando la dirección de arriba.',
};

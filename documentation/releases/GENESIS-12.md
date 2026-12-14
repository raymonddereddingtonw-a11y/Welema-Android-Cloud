# GENESIS 12 — Page Migration & Authentication Integration

## Páginas
A camada page-adapter aplica classes WM11 aos elementos encontrados nas sete páginas existentes:
overview, mining, mainpower, bitcoin, wallet, market e settings.

## Componentes adaptados
- Cartões e métricas.
- Grelhas de conteúdo.
- Painéis de gráficos.
- Tabelas e contentores.
- Cabeçalhos e secções.
- Comandos de mineração.

## Autenticação externa
Fornecedor preparado: Supabase Auth.
SDK: @supabase/supabase-js 2.105.0.
Métodos preparados:
- Palavra-passe.
- Passkeys/WebAuthn.
- Sessões persistentes geridas pelo fornecedor.

## Configuração pendente
1. Criar um projeto Supabase sob controlo do proprietário.
2. Configurar Site URL e origens permitidas.
3. Ativar Password Auth e Passkeys no painel.
4. Definir o RP ID e origens HTTPS finais.
5. Colocar apenas a chave publicável/anon no cliente.
6. Configurar RLS nas tabelas e políticas de acesso.
7. Testar registo, login, sessão, logout e recuperação.

## Segurança
Nunca colocar service_role, secret keys ou credenciais administrativas no frontend.
Não guardar palavras-passe em localStorage.
Passkeys dependem de WebAuthn e do autenticador do dispositivo.
Reconhecimento facial 2D/3D independente não está implementado.

## Integridade
Rotas, catálogo, servidor e portas existentes preservados.
Nenhuma métrica de mineração fictícia foi introduzida.

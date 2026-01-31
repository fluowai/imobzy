# 🚀 Guia de Configuração do Supabase - Imobzy

## ✅ Passo a Passo Completo

### **1. Criar Projeto no Supabase**

1. Acesse [supabase.com](https://supabase.com)
2. Clique em **"Start your project"**
3. Faça login com GitHub
4. Clique em **"New Project"**
5. Preencha:
   - **Name**: `imobzy` (ou nome de sua preferência)
   - **Database Password**: Crie uma senha forte
   - **Region**: `South America (São Paulo)` (mais próximo do Brasil)
6. Clique em **"Create new project"**
7. Aguarde ~2 minutos para o projeto ser criado

---

### **2. Executar Scripts SQL**

1. No Supabase, vá em **SQL Editor** (menu lateral)
2. Clique em **"New query"**
3. Copie e cole o conteúdo do arquivo `database/01_core_schema.sql`
4. Clique em **"Run"** (ou pressione `Ctrl+Enter`)
5. Aguarde a execução (deve aparecer "Success")
6. Repita para os outros arquivos:
   - `database/02_integrations_schema.sql`
   - `database/03_triggers_functions.sql`
   - `database/04_rls_policies.sql`
   - `database/05_seed_data.sql` (dados de teste - opcional)

**Dica**: Se der erro em algum script, verifique se executou os anteriores primeiro!

---

### **3. Obter Credenciais**

1. No Supabase, vá em **Settings** → **API** (menu lateral)
2. Copie as seguintes informações:
   - **Project URL**: `https://seu-projeto.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (chave longa)

---

### **4. Configurar .env.local**

1. Na raiz do projeto Imobzy, crie o arquivo `.env.local`
2. Cole o seguinte conteúdo:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anon_aqui
```

3. **Substitua** os valores pelas suas credenciais copiadas no passo 3
4. Salve o arquivo

**⚠️ IMPORTANTE**: Nunca commite o arquivo `.env.local` no Git!

---

### **5. Reiniciar o Servidor**

1. Pare o servidor de desenvolvimento (`Ctrl+C` no terminal)
2. Inicie novamente:

```bash
npm run dev
```

3. Acesse `http://localhost:5173`

---

## ✅ Verificação

Se tudo estiver correto, você verá:

1. ✅ **Indicador verde** no canto inferior direito: "Supabase Conectado"
2. ✅ **Dashboard** mostrando dados reais do banco
3. ✅ **Nenhum erro** no console do navegador

---

## 🔍 Verificar Dados no Supabase

1. No Supabase, vá em **Table Editor** (menu lateral)
2. Você deve ver as tabelas criadas:
   - `tenants`
   - `users`
   - `properties`
   - `leads`
   - `landing_pages`
   - etc.

3. Se executou o `05_seed_data.sql`, verá:
   - 1 tenant demo
   - 3 usuários
   - 2 imóveis
   - 2 leads
   - 1 landing page

---

## 🐛 Solução de Problemas

### **Erro: "Supabase Não Configurado"**

- Verifique se criou o arquivo `.env.local`
- Verifique se as variáveis estão corretas
- Reinicie o servidor

### **Erro: "Erro de Conexão"**

- Verifique se o projeto Supabase está ativo
- Verifique se a URL está correta
- Verifique sua conexão com a internet

### **Erro ao executar SQL**

- Execute os scripts na ordem correta (01 → 05)
- Verifique se não pulou nenhum script
- Leia a mensagem de erro para identificar o problema

### **Dados não aparecem**

- Verifique se executou o `05_seed_data.sql`
- Verifique o tenant_id no localStorage (deve ser o UUID do demo)
- Abra o console do navegador e veja se há erros

---

## 📊 Próximos Passos

Após a configuração:

1. ✅ **Cadastrar imóveis** - Use o módulo "Cadastro de Imóveis"
2. ✅ **Adicionar leads** - Use o módulo "Leads & CRM"
3. ✅ **Criar landing pages** - Use o "Landing Page Builder"
4. ✅ **Configurar WhatsApp** - Use "Conexões WhatsApp"

---

## 🔐 Segurança

- ✅ RLS (Row Level Security) está habilitado em todas as tabelas
- ✅ Multi-tenant isolation automático
- ✅ Credenciais nunca são expostas no frontend
- ✅ Soft deletes em todas as tabelas

---

## 📞 Suporte

Se tiver problemas:

1. Verifique a documentação do Supabase: https://supabase.com/docs
2. Verifique os logs no console do navegador (F12)
3. Verifique os logs no Supabase (Logs → API)

---

**Versão**: 1.0.0  
**Data**: 31/01/2026  
**Status**: ✅ Pronto para uso

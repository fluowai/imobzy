# 🔧 Correção: Adicionar Coluna `content` ao Banco

## ❌ Erro Atual

```
Error creating landing page: Could not find the 'content' column of 'landing_pages' in the schema cache
```

## ✅ Solução

Execute o SQL abaixo no **Supabase SQL Editor**:

### **Passo 1: Acessar Supabase**

1. Abra: https://supabase.com/dashboard/project/wgpkazpkuatreindaeuz
2. Vá em **SQL Editor** (menu lateral)
3. Clique em **New Query**

### **Passo 2: Executar SQL**

Cole e execute este SQL:

```sql
-- Add content column to landing_pages table
ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS content JSONB;

-- Add video_urls column for storing video URLs
ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS video_urls TEXT[] DEFAULT '{}';

-- Add rural_data column for storing rural property information
ALTER TABLE landing_pages
ADD COLUMN IF NOT EXISTS rural_data JSONB;

-- Add comments for documentation
COMMENT ON COLUMN landing_pages.content IS 'Complete JSON content of the landing page';
COMMENT ON COLUMN landing_pages.video_urls IS 'Array of video URLs (YouTube, Vimeo, etc.)';
COMMENT ON COLUMN landing_pages.rural_data IS 'Rural property specific data';
```

### **Passo 3: Verificar**

Execute para confirmar:

```sql
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'landing_pages'
  AND column_name IN ('content', 'video_urls', 'rural_data');
```

Deve retornar:

```
content      | jsonb
video_urls   | ARRAY
rural_data   | jsonb
```

### **Passo 4: Testar**

Volte ao sistema e tente gerar uma landing page novamente!

---

## 📋 O que essas colunas fazem?

### **`content` (JSONB)**

Armazena o conteúdo completo da landing page:

```json
{
  "hero": { "headline": "...", "subheadline": "...", "cta": "..." },
  "features": [...],
  "description": { "intro": "...", "story": "...", "conclusion": "..." },
  "benefits": [...],
  "callToAction": { "urgency": "...", "primary": "..." }
}
```

### **`video_urls` (TEXT[])**

Array de URLs de vídeos:

```json
["https://youtube.com/watch?v=...", "https://vimeo.com/..."]
```

### **`rural_data` (JSONB)**

Dados específicos de propriedades rurais:

```json
{
  "area_total": "500 hectares",
  "soil_type": "Latossolo Vermelho",
  "water_resources": ["Rio perene", "3 nascentes"],
  "car_number": "GO-1234567-ABCD1234",
  ...
}
```

---

## 🚀 Depois de Executar

✅ Landing pages serão salvas com conteúdo completo  
✅ Vídeos serão armazenados  
✅ Dados rurais serão preservados  
✅ Sistema funcionará 100%

---

**Arquivo SQL**: `database/06_landing_pages_update.sql`

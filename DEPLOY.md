# Guia de Deploy - ImportaCerto

## 🚀 Como Publicar Seu MVP

### Opções de Hospedagem Gratuita

#### 1. **Netlify (Recomendado para Iniciantes)**
1. Acesse [netlify.com](https://netlify.com)
2. Faça login/cadastro
3. Arraste a pasta do projeto para o site
4. Seu site estará online em segundos!
5. Netlify vai gerar uma URL como: `amazing-site-123456.netlify.app`

#### 2. **Vercel**
1. Acesse [vercel.com](https://vercel.com)
2. Conecte com GitHub ou faça upload
3. Deploy automático
4. URL personalizada disponível

#### 3. **GitHub Pages**
1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em Settings > Pages
4. Selecione a branch main
5. Seu site ficará em: `seuusuario.github.io/importacerto`

#### 4. **Firebase Hosting**
1. Crie projeto no [Firebase Console](https://console.firebase.google.com)
2. Instale Firebase CLI: `npm install -g firebase-tools`
3. Execute: `firebase init hosting`
4. Deploy: `firebase deploy`

### 📊 SEO e Analytics

#### Google Analytics (Recomendado)
1. Crie conta no [Google Analytics](https://analytics.google.com)
2. Adicione este código antes do `</head>` no index.html:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

#### Google Search Console
1. Registre seu site no [Search Console](https://search.google.com/search-console)
2. Verifique propriedade
3. Submeta seu sitemap

### 🎯 Marketing Inicial

#### 1. **Redes Sociais**
- Crie posts no LinkedIn sobre "ferramenta gratuita para importação"
- Compartilhe em grupos do Facebook sobre importação
- Stories no Instagram com exemplos de cálculo

#### 2. **Conteúdo para Blog (Futuro)**
- "Como calcular imposto da Shein em 2025"
- "Remessa Conforme: guia completo"
- "AliExpress ficou mais caro? Descubra quanto"

#### 3. **Parcerias**
- Contate influenciadores que falam sobre importação
- Grupos de Telegram sobre compras internacionais
- Fóruns como Reddit Brasil

### 💡 Melhorias Pós-Launch

#### Fase 1 (Primeira semana)
- [ ] Google Analytics instalado
- [ ] Testar em diferentes dispositivos
- [ ] Coletar feedback inicial
- [ ] Corrigir bugs encontrados

#### Fase 2 (Primeiro mês)
- [ ] Integração com API de câmbio
- [ ] Seleção de estados para ICMS
- [ ] Histórico de cálculos
- [ ] Botão de compartilhar

#### Fase 3 (Segundo mês)
- [ ] PWA (funciona offline)
- [ ] Blog integrado
- [ ] Landing page otimizada
- [ ] Newsletter

### 📈 Métricas Importantes

#### KPIs Iniciais
- Visitantes únicos por dia
- Taxa de conversão (pessoas que fazem cálculo)
- Tempo na página
- Taxa de rejeição

#### Metas Realistas
- **Semana 1:** 50-100 visitantes
- **Mês 1:** 500-1000 visitantes
- **Mês 3:** 2000-5000 visitantes

### 🔧 Configurações Técnicas

#### robots.txt
Crie arquivo na raiz:
```
User-agent: *
Allow: /
Sitemap: https://seudominio.com/sitemap.xml
```

#### sitemap.xml
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://seudominio.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://seudominio.com/guia.html</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

### 🎨 Customizações Rápidas

#### Domínio Personalizado
- **Sugestões:** importacerto.com.br, calculaimportacao.com.br
- **Registro:** registro.br (para .com.br) ou Cloudflare

#### Cores da Marca
- Primária: #667eea (azul)
- Secundária: #48bb78 (verde)
- Fundo: gradiente azul-roxo

### ⚡ Checklist Pré-Launch

- [ ] Testado em Chrome, Firefox, Safari
- [ ] Responsivo (mobile + desktop)
- [ ] Velocidade de carregamento < 3s
- [ ] Sem erros no console
- [ ] Meta tags configuradas
- [ ] Favicon adicionado
- [ ] Analytics configurado

### 🚨 Avisos Legais

**Adicionar disclaimer:**
"Esta calculadora é uma ferramenta de estimativa baseada nas regras vigentes. Para informações oficiais, consulte a Receita Federal."

---

**Boa sorte com seu primeiro SaaS! 🚀**

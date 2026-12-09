# Centauro RunTech Quest — Showroom VR de Tênis Premium

Aplicação Desktop VR interativa desenvolvida com **A-Frame / Three.js + WebXR**, com integração preparada para **NVIDIA Omniverse** (path-tracing e física em tempo real).

Tema: Centauro — paleta vermelha (#E30613), preta (#0A0A0A) e branca (#FFFFFF).

---

## 📁 Arquitetura de Arquivos

```
landpage-quest-tenis/
├── index.html                      # Página principal + cena A-Frame/WebXR
├── README.md                       # Este arquivo
├── css/
│   └── style.css                   # Estilos Centauro (vermelho/preto/branco) + HUD VR
├── js/
│   ├── app.js                      # Orquestração principal: WebXR, carga de tênis, eventos
│   ├── data/
│   │   └── shoes-data.js           # Catálogo dos 3 tênis premium (dados, tech, hotspots)
│   └── components/
│       ├── shoe-manipulator.js     # Agarrar, rotacionar 360°, aproximar (zoom/pinch)
│       ├── exploded-view.js        # Vista explodida: cabedal / entressola / solado
│       ├── hotspot-system.js       # Pontos de interesse + painéis informativos
│       └── omniverse-bridge.js     # Bridge de física para NVIDIA Omniverse (WebSocket/HTTP)
└── assets/
    ├── models/                     # Modelos GLB dos tênis (a serem adicionados)
    │   ├── nike-pegasus-41.glb
    │   ├── asics-gel-kayano.glb
    │   └── adidas-ultraboost-light.glb
    ├── textures/
    │   └── thumbnails/
    │       ├── nike-pegasus-41.jpg
    │       ├── asics-kayano.jpg
    │       └── adidas-ultraboost.jpg
    └── environment/                # Texturas de arena/pista (opcional)
```

---

## 👟 Tênis no Catálogo Premium

| Modelo | Tecnologia de Amortecimento | Categoria |
|--------|----------------------------|-----------|
| **Nike Air Zoom Pegasus 41** | Zoom Air + Espuma ReactX | Neutro / Dia a dia |
| **Asics Gel-Kayano 31** | PureGEL + 4D Guidance System | Estabilidade / Suporte |
| **Adidas Ultraboost Light** | Light BOOST | Neutro / Energia |

> Modelos de entrada (ex: Oxer) foram intencionalmente excluídos — catálogo exclusivamente premium.

---

## 🎮 Interações Implementadas

1. **Manipulação** — Agarre com os controllers VR, rotacione 360° e aproxime/afaste (pinch/zoom) para examinar malha e texturas.
2. **Vista Explodida** — Botão "Vista Explodida" no HUD separa cabedal, entressola e solado no espaço.
3. **Hotspots** — Esferas vermelhas pulsantes em cada tênis; ao tocar, abrem painel com história, tecnologias e infográfico de amortecimento.
4. **Física Omniverse** — Cada tênis envia parâmetros de colisão (bounding box), deformação (escala/deslocamento) e dados de malha via WebSocket para a engine da NVIDIA Omniverse.

---

## 🛠️ Build e Execução (Desktop VR)

### Pré-requisitos

- Node.js 18+ instalado
- Navegador com suporte a WebXR (Chrome, Edge, Firefox)
- Headset VR compatível (Meta Quest 2/3/Pro, Valve Index, HTC Vive, etc.) conectado via Air Link, Link Cable ou Virtual Desktop
- Para Omniverse: NVIDIA Omniverse instalado e o serviço de physics bridge escutando em `ws://localhost:8080`

### 1. Servidor Local

A aplicação precisa de um servidor HTTP (não funciona abrindo o `index.html` diretamente por conta de CORS nos módulos e modelos GLB).

```bash
# Usando npx http-server (recomendado)
npx http-server -p 8080 -c-1

# Ou usando Python 3
python -m http.server 8080

# Ou usando Node (http-server)
npm install -g http-server
http-server -p 8080
```

Acesse: `http://localhost:8080`

### 2. Entrar na VR

1. Clique em **"Entrar na VR"** ou **"Entrar em Realidade Virtual"**.
2. Coloque o headset e use os controllers:
   - **Gatilho (Trigger)**: agarrar tênis
   - **Analógico / Touchpad**: mover-se pelo showroom
   - **Botão A/B ou X/Y**: interagir com hotspots e HUD

### 3. Adicionar Modelos 3D Reais

Os caminhos nos dados apontam para arquivos `.glb` que precisam ser obtidos/criados:

```bash
mkdir -p assets/models assets/textures/thumbnails
```

Coloque os modelos:
- `assets/models/nike-pegasus-41.glb`
- `assets/models/asics-gel-kayano.glb`
- `assets/models/adidas-ultraboost-light.glb`

> **Nota:** Os modelos GLB devem ter as partes nomeadas (ex: `solado`, `entressola`, `cabedal`) para que a vista explodida funcione corretamente.

### 4. Integração com NVIDIA Omniverse (Física)

O componente `omniverse-bridge` envia dados via WebSocket para `ws://localhost:8080/omniverse/physics`.

**Passos para conectar:**

1. Inicie o NVIDIA Omniverse Nucleus/Physics no seu Desktop.
2. Ative o servidor WebSocket de física na porta 8080.
3. Ao iniciar a aplicação VR, o toast "Omniverse Physics: Conectado" aparecerá se a conexão tiver sucesso.
4. Os dados enviados incluem:
   - `collisionBounds` — caixa delimitadora para colisão
   - `deformation.scale` e `deformation.displacement` — deformação da malha
   - `geometries` — vértices e normais para simulação de tecido/malha

Para usar o **path-tracing do Omniverse**, exporte a cena para USD (Universal Scene Description) e renderize com o motor RTX do Omniverse.

---

## 📜 Scripts dos Componentes

### shoe-manipulator.js
- Eventos: `grab-start`, `grab-end`, `pinch-started`, `pinch-moved`, `pinch-ended`
- Propriedades: `zoomSpeed`, `minDistance`, `maxDistance`, `rotationSpeed`

### exploded-view.js
- Requer partes nomeadas no GLB: `solado`, `entressola`, `cabedal`
- Evento: `exploded-view-toggled`

### hotspot-system.js
- Hotspots definidos em `shoes-data.js` com posição, descrição e tecnologia
- Evento: `hotspot-activated`

### omniverse-bridge.js
- Endpoint WebSocket configurável
- Envio periódico (configurável via `sendInterval`)
- Evento: `omniverse-connected`

---

## 📜 Tecnologias

| Camada | Tecnologia |
|--------|------------|
| Renderização | Three.js via A-Frame 1.4.0 |
| WebXR | WebXR Device API (A-Frame) |
| Estilização | CSS3 (variáveis Centauro) |
| Dados | JavaScript ES6+ |
| Física | NVIDIA Omniverse (bridge WebSocket) |
| Modelos | glTF / GLB |

---

## 🚀 Roadmap Futuro

- [ ] Modelos GLB reais com partes nomeadas (solado/entressola/cabedal)
- [ ] Integração completa com Omniverse USD Export
- [ ] Suporte a haptica nos controllers (vibração ao pegar tênis)
- [ ] Multiusuário (showroom compartilhado)
- [ ] Carrinho de compras integrado com API da Centauro
document.addEventListener("DOMContentLoaded", () => {
  const btnEnter = document.getElementById("btn-enter-vr");
  const btnExplore = document.getElementById("btn-explore");
  const scene = document.getElementById("vr-scene");
  const infoPanel = document.getElementById("info-panel");
  const panelTitle = document.getElementById("panel-title");
  const panelTech = document.getElementById("panel-tech");
  const panelDesc = document.getElementById("panel-desc");
  const uiOverlay = document.getElementById("ui-overlay");

  const shoes = document.querySelectorAll(".shoe");
  let vrActive = false;

  // Entrar em VR (WebXR)
  btnEnter.addEventListener("click", async () => {
    try {
      await scene.enterVR();
      vrActive = true;
      document.body.classList.add("vr-entered");
      btnEnter.style.display = "none";
      btnExplore.style.display = "inline-block";
    } catch (err) {
      console.error("Erro ao entrar em VR:", err);
      alert("Não foi possível iniciar o WebXR. Abra esta página no navegador do Meta Quest.");
    }
  });

  // Função para abrir painel de info do tênis
  function openShoeInfo(el) {
    const name = el.getAttribute("data-name");
    const tech = el.getAttribute("data-tech");
    const desc = el.getAttribute("data-desc");

    panelTitle.setAttribute("text", "value: " + name + "; color: #fff; align: center; width: 3; baselineshift: -40");
    panelTech.setAttribute("text", "value: " + tech + "; color: #22d3ee; align: center; width: 3; baselineshift: 0");
    panelDesc.setAttribute("text", "value: " + desc + "; color: #e2e8f0; align: center; width: 3; baselineshift: 40");

    infoPanel.setAttribute("visible", "true");

    // Destaca o tênis selecionado
    shoes.forEach((s) => {
      s.setAttribute("opacity", "0.4");
    });
    el.setAttribute("opacity", "1");
  }

  function closeShoeInfo() {
    infoPanel.setAttribute("visible", "false");
    shoes.forEach((s) => s.setAttribute("opacity", "1"));
  }

  // Eventos de clique (controle Quest / gaze)
  shoes.forEach((shoe) => {
    shoe.addEventListener("click", (evt) => {
      if (infoPanel.getAttribute("visible") === "true") {
        closeShoeInfo();
      } else {
        openShoeInfo(shoe);
      }
    });
  });

  // Fechar painel ao clicar no chão (fora dos tênis)
  scene.addEventListener("click", (evt) => {
    if (evt.target === scene || evt.target.id === "floor") {
      closeShoeInfo();
    }
  });

  // Sair do VR
  scene.addEventListener("exit-vr", () => {
    vrActive = false;
    document.body.classList.remove("vr-entered");
    btnEnter.style.display = "inline-block";
    btnExplore.style.display = "none";
    closeShoeInfo();
  });

  // Ajusta cursor para controle do Quest
  const cursor = document.getElementById("gaze-cursor");
  scene.addEventListener("enter-vr", () => {
    // O cursor fuse continua ativo para gaze; controles usam clique
    console.log("VR iniciado");
  });
});
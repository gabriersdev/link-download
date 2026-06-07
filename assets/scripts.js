const { createApp, nextTick } = Vue;

createApp({
  data() {
    return {
      inputText: '',
      videos: []
    }
  },
  mounted() {
    AOS.init();
  },
  methods: {
    generateDownloads() {
      const text = this.inputText;
      this.videos = [];

      const lines = text.split('\n');
      let currentTitle = '';

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        if (line.startsWith('http://') || line.startsWith('https://')) {
          this.videos.push({
            id: Date.now() + i,
            title: currentTitle || `Video ${this.videos.length + 1}`,
            url: line,
            isDownloading: false,
            isDownloaded: false
          });
          currentTitle = '';
        } else {
          currentTitle = line;
        }
      }

      if (this.videos.length === 0) {
        this.showToast('Nenhum link de vídeo encontrado. Verifique o formato do texto.');
      } else {
        this.showToast(`${this.videos.length} links gerados com sucesso!`);
      }

      nextTick(() => {
        AOS.refresh();
      });
    },
    showExample() {
      this.inputText = `Trabalhando com Listas e Arrays\n\nhttps://example.com/video1.mp4\n\n\nTrabalhando com Set\n\nhttps://example.com/video2.mp4`;
      this.generateDownloads();
    },
    async forceDownload(video) {
      if (video.isDownloading) return;
      // TODO - tratar titulo do video e remover caracteres nao suportado pelo windows e linux para download: como `:`, `*`, `?`, `<`, `>` e outros
      const title = video.title.replace(/\//g, "").replace(/\:/g, "").replace(/\*/g, "").replace(/\?/g, "").replace(/\</g, "").replace(/\>/g, "");

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(title);
        }
      } catch (err) {
        console.error('Falha ao copiar nome para a área de transferência:', err);
      }

      try {
        video.isDownloading = true;
        this.showToast(`Iniciando o download de "${video.title}"... Isso pode demorar alguns minutos dependendo do tamanho.`);

        const response = await fetch(video.url);

        if (!response.ok) {
          throw new Error('Falha na resposta da rede.');
        }

        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = blobUrl;
        a.download = `${video.title}.mp4`;
        document.body.appendChild(a);

        a.click();

        window.URL.revokeObjectURL(blobUrl);
        document.body.removeChild(a);

        this.showToast(`Download de "${video.title}" concluído!`);
      } catch (error) {
        console.error('Erro no download:', error);
        this.showToast(`O download direto foi bloqueado pelo navegador (CORS). Abrindo na aba normal...`);

        // Fallback: tentar abrir normalmente caso de erro de CORS
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = video.url;
        a.target = "_blank";
        a.download = `${video.title}.mp4`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } finally {
        video.isDownloading = false;
        video.isDownloaded = true;
      }
    },
    showToast(message) {
      const toastContainer = document.getElementById('toast-container');
      const toastTemplate = document.getElementById('toast-template');
      const toastEl = toastTemplate.content.cloneNode(true).firstElementChild;
      const toastBody = toastEl.querySelector('.toast-body');

      toastBody.textContent = message;
      toastContainer.appendChild(toastEl);

      const toast = new bootstrap.Toast(toastEl);
      toast.show();

      toastEl.addEventListener('hidden.bs.toast', () => {
        toastEl.remove();
      });
    },
    resetForm() {
      this.inputText = '';
      this.videos = [];
    }
  }
}).mount('#app');
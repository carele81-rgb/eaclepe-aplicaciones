if (!window.Chart) {
  window.Chart = class BasicChart {
    constructor(canvas, config) {
      this.canvas = canvas;
      this.config = config;
      this.draw();
    }

    destroy() {
      const ctx = this.canvas.getContext("2d");
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    draw() {
      const ctx = this.canvas.getContext("2d");
      const rect = this.canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      this.canvas.width = rect.width * dpr;
      this.canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      const values = this.config.data.datasets[0].data;
      const labels = this.config.data.labels;
      const width = rect.width;
      const height = rect.height;
      const padding = 42;
      const min = Math.min(...values);
      const max = Math.max(...values);
      const range = max - min || 1;
      const color = this.config.data.datasets[0].borderColor || "#0d7c66";

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(120, 130, 145, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padding, padding);
      ctx.lineTo(padding, height - padding);
      ctx.lineTo(width - padding, height - padding);
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      values.forEach((value, index) => {
        const x = padding + (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
        const y = height - padding - ((value - min) / range) * (height - padding * 2);
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.font = "12px Segoe UI, Arial, sans-serif";
      ctx.textAlign = "center";
      labels.forEach((label, index) => {
        const x = padding + (index * (width - padding * 2)) / Math.max(labels.length - 1, 1);
        ctx.fillText(label, x, height - 14);
      });
    }
  };
}

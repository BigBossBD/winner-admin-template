const AppCharts = {
  chartData: {
    weekly: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], values: [65, 42, 78, 56, 90, 72, 85] },
    monthly: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], values: [45, 62, 55, 78, 68, 82, 90, 75, 88, 92, 70, 85] },
  },

  renderChart(range) {
    const data = this.chartData[range];
    const chart = document.getElementById('barChart');

    if (!data || !chart) {
      return;
    }

    chart.innerHTML = '';
    const max = Math.max(...data.values);

    data.values.forEach((value, index) => {
      const col = document.createElement('div');
      col.className = 'bar-col';

      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.height = '0%';

      const label = document.createElement('div');
      label.className = 'bar-label';
      label.textContent = data.labels[index];

      col.appendChild(bar);
      col.appendChild(label);
      chart.appendChild(col);

      requestAnimationFrame(() => {
        window.setTimeout(() => {
          bar.style.height = `${Math.max(4, (value / max) * 100)}%`;
        }, index * 60);
      });
    });

    document.querySelectorAll('[data-chart-range]').forEach((button) => {
      button.classList.toggle('active', button.dataset.chartRange === range);
    });
  },

  animateProgressBars() {
    document.querySelectorAll('.progress-fill[data-width]').forEach((bar, index) => {
      window.setTimeout(() => {
        bar.style.width = bar.dataset.width;
      }, 300 + index * 150);
    });
  },

  init() {
    if (!document.getElementById('barChart')) {
      return;
    }

    this.renderChart('weekly');
    window.setTimeout(() => this.animateProgressBars(), 600);
  },
};

export default AppCharts;

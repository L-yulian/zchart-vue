// 监听主线程指令，生成 10 W 条数据
self.onmessage = ({ data }) => {
  if (data.cmd === 'run') {
    const list = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      name: `item-${i}`,
      value: Math.random() * 100,
      time: Date.now()
    }));
    // 一次性发回
    self.postMessage({ list });
  }
};
export function scale() {
  const desginWidth = 1920;
  const desginHeight = 1080;

  // const scaleX = window.innerWidth / desginWidth;
  // const scaleY = window.innerHeight / desginHeight;
  const scaleX = document.documentElement.clientWidth / desginWidth;
  const scaleY = document.documentElement.clientHeight / desginHeight;
  
  return Math.min(scaleX, scaleY);
}

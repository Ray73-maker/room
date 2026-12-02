// 화면 위에 띄우는 글(알림, 안내, 시계). 지금은 자리만 잡아 둔 빈 구현이에요.

export function createHud(ctx) {
  return {
    toast(text, ms = 2200) {},
    setPrompt(textOrNull) {},
    setVisible(visible) {},
    update(dt) {},
  };
}

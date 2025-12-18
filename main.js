//小数点を入れた時の電卓の挙動をきれいにするのがあまりにも難しかった(例 011は表示したくないが0.11は許可したいなど)
// なのでかなりAIに聞いて作りました。挙動の理解はできましたがそれだと納得できなかったんで自分で小数点なしの電卓をsub.jsで作っています

const display = document.getElementById('kekka');
const operators = ['+', '-', '*', '/']; 
document.querySelector("#clear").addEventListener('click', () => {
  clear();
});
document.querySelector("#keisan").addEventListener('click', () => {
  keisan();
});
document.querySelectorAll(".number").forEach(button => {
  button.addEventListener('click', () => {
    nyuuryoku(button.textContent);
  });
});

function clear() {
  display.value = '';
}

function keisan() {
  display.value = eval(display.value);
}


function nyuuryoku(value) {
    let currentValue = display.value;
    const parts = currentValue.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    const lastChar = currentValue.slice(-1);
    // 現在の表示が空（最初の入力）の場合の制御 (変更なし)
    if (currentValue === "") {
        // '+' '*' '/' のいずれかであれば入力を無視
        if (value === '+' || value === '*' || value === '/') {
            return; 
        }
    }
    
    // 1. 入力値が数字の場合のチェック (変更なし)
    if (!isNaN(value)) {
        if (lastPart === "0" && value === '0') {
            return;
        }
        if (lastPart === "0" && value !== '0') {
            display.value = currentValue.slice(0, -1) + value;
            return;
        }
    }
    
    // 2. 入力値がピリオド（.）の場合のチェック (変更なし)
    if (value === '.') {
        if (lastPart.includes('.')) {
            return;
        }
        if (currentValue === "" || operators.includes(lastChar)) {
            display.value += '0';
        }
    }

    // 3. 入力値が演算子の場合の処理 (ロジック修正)
    if (operators.includes(value)) {
        
        // 最後の文字が既に演算子である場合の処理
        if (operators.includes(lastChar)) {

            // 例外: 直前の演算子が '*' または '/' で、かつ今回入力されたのが '-' の場合は許可する
            // つまり、'3*-' や '5/-' の形を許可する
            if ((lastChar === '*' || lastChar === '/') && value === '-') {
                 // 何もしない（次の行でそのまま追加される）
            } 
            // 直前が '+', '-', '*', '/' で、今回が '+' の場合などを弾く
            // 例: '3+*' は防ぐ, '3--' は防ぐ, '3*-*' は防ぐ
            else {
                return; // 入力を無視する
            }
        }
    }
    
    // どの条件にも当てはまらなければ、通常通り値を末尾に追加
    display.value += value;
}




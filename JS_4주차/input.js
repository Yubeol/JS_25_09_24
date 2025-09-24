// 모듈을 추출
const repl = require('repl');

// 입력
repl.start({
    prompt: "입력_때_앞에_출력할_문자열",
    eval: (command, context, filename, callback) => {
        //입력 (command)을 받았을 때 처리를 수행.
        // 처리 완료
        callback();
    }
});
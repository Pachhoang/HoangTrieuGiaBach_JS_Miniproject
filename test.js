let n = prompt("Nhập vào một biến số nguyên n");

    if (n % 2 == 0) {
        console.log("n là số chẵn ");

    } else {
        console.log("n là số lẻ");
    }

    if (n > 0) {
        console.log("n là số dương");

    } else if (n < 0) {
        console.log("n là số âm");

    } else if (n == 0) {
        console.log("n là số 0");   
        
    }
    if(n>0){
        for(let i=1;i<=n;i++){
            console.log(i);
            
        }
    }else{
        console.log("Dãy số không hợp lệ");
        
    }
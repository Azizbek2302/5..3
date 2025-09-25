confirm(`hozr sizda random sonlar chiqadi`)
let num = Math.floor(Math.random() * 100)
alert("random orqali chiqan son:" + num)
let iks = confirm(`endi buni 2 ga kopaytiramz`)
let kopaytirish = num * 2
let bolish = num / 2
let qoldiq = num % 3
alert(`random orqali chiqan son ${num} 
    uni 2 ga koppaytirganda javobi ${kopaytirish}
    va shu soni 2 ga bolganda javob ${bolish}
    va shu soni 3 ga bolganda qoldiqini javobi ${qoldiq}`)


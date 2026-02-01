function identificarBandeiraCartao(numeroCartao) {
    const numeroLimpo = numeroCartao.toString().replace(/\D/g, '');
    
    if (!numeroLimpo) {
        return 'Número de cartão inválido';
    }

    const regras = [
        { bandeira: 'Visa', regex: /^4/ },
        { bandeira: 'American Express', regex: /^3[47]/ },
        { bandeira: 'Hipercard', regex: /^6062/ },
        { bandeira: 'Discover', regex: /^(6011|65|64[4-9])/ },
        { bandeira: 'Elo', regex: /^(4011|4312|4389|4514|4576|5041|5067|5090|6277|6362|6363|6500|6504|6505|6507|6509|6516|6550|6551)/ },
        { bandeira: 'MasterCard', regex: /^(5[1-5]|2[2-7][2-9][0-9]|22[3-9][0-9]|2720)/ }
    ];

    for (let regra of regras) {
        if (regra.regex.test(numeroLimpo)) {
            return regra.bandeira;
        }
    }

    return 'Bandeira não identificada';
}

//EXEMPLO
console.log(identificarBandeiraCartao('4111 1111 1111 1111')); // Visa
console.log(identificarBandeiraCartao('5123 4567 8901 2345')); // MasterCard
console.log(identificarBandeiraCartao('3712 345678 90123')); // American Express


module.exports = {
    identificarBandeiraCartao
};
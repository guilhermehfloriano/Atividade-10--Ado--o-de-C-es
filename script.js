let cpfsCadastrados = ["11111111111", "22222222222"];

document.getElementById("formAdocao").addEventListener("submit", function (e) {
    e.preventDefault();

    let nome     = document.getElementById("nome").value;
    let email    = document.getElementById("email").value;
    let moradia  = document.getElementById("moradia").value;
    let quintal  = document.querySelector('input[name="quintal"]:checked');
    let telefone = document.getElementById("telefone").value;
    let cpf      = document.getElementById("cpf").value;
    let idade    = document.getElementById("idade").value;
    let cidade   = document.getElementById("cidade").value;
    let tevePet  = document.querySelector('input[name="tevePet"]:checked');
    let horas    = document.getElementById("horas").value;
    let motivo   = document.getElementById("motivo").value;
    let termo    = document.getElementById("termo").checked;

    if (nome.length < 3) return alert("Nome inválido. Mínimo de 3 caracteres.");
    if (!email.includes("@")) return alert("Email inválido.");
    if (moradia === "") return alert("Selecione o tipo de moradia.");
    if (!quintal) return alert("Informe se possui quintal.");
    if (telefone.length < 8) return alert("Telefone inválido. Mínimo de 8 dígitos.");
    if (cpf === "") return alert("CPF é obrigatório.");
    if (idade === "" || Number(idade) < 18) return alert("Você deve ter 18 anos ou mais.");
    if (cidade === "") return alert("Cidade é obrigatória.");
    if (!tevePet) return alert("Informe se já teve pet antes.");
    if (horas === "" || isNaN(Number(horas))) return alert("Informe um valor válido para as horas.");
    if (motivo.length < 10) return alert("Motivo inválido. Mínimo de 10 caracteres.");
    if (!termo) return alert("Aceite o termo de responsabilidade.");

    if (cpfsCadastrados.includes(cpf)) return alert("CPF já cadastrado.");

    if (moradia === "apartamento" && quintal.value === "sim") {
        return alert("Quem mora em apartamento não pode indicar que possui quintal.");
    }

    if (moradia === "apartamento") {
        let permiteAnimais = confirm("Seu apartamento permite animais?");
        if (!permiteAnimais) return alert("Não é possível adotar sem permissão do local.");
    }

    if (moradia === "casa" && quintal.value === "sim") {
        alert("Certifique-se de que o quintal é seguro para o animal.");
    }

    if (Number(horas) > 8) {
        let justificativa = prompt("Mais de 8 horas sozinho. Forneça uma justificativa:");
        if (!justificativa || justificativa.trim() === "") {
            return alert("Justificativa obrigatória para mais de 8 horas.");
        }
    }

    if (tevePet.value === "nao") {
        alert("Como você nunca teve pet, a ONG poderá realizar acompanhamento após a adoção.");
    }

    let motivoLower = motivo.toLowerCase().trim();

    if (motivoLower === "quero" || motivoLower === "porque sim") {
        return alert("Motivo genérico. Por favor explique melhor.");
    }

    if (motivoLower.includes("não tenho condições") || motivoLower.includes("sem dinheiro")) {
        return alert("Envio bloqueado: sem condições financeiras informadas.");
    }

    if (motivoLower.includes("hoje") || motivoLower.includes("agora")) {
        alert("Atenção: decisão no mesmo dia pode ser impulsiva.");
    }

    cpfsCadastrados.push(cpf);

    document.getElementById("resultado").innerHTML =
        "Cadastro realizado com sucesso!<br>" +
        "Nome: "          + nome          + "<br>" +
        "Email: "         + email         + "<br>" +
        "Moradia: "       + moradia       + "<br>" +
        "Quintal: "       + quintal.value + "<br>" +
        "Telefone: "      + telefone      + "<br>" +
        "CPF: "           + cpf           + "<br>" +
        "Idade: "         + idade         + "<br>" +
        "Cidade: "        + cidade        + "<br>" +
        "Teve pet: "      + tevePet.value + "<br>" +
        "Horas sozinho: " + horas         + "<br>" +
        "Motivo: "        + motivo;
});
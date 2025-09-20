document.addEventListener("DOMContentLoaded", () => {
    const submitBtn = document.querySelector("#submitQuiz");
    const feedbackSection = document.querySelector("#feedback");

    submitBtn.addEventListener("click", (e) => {
        e.preventDefault();

        // Questões obrigatórias: 1,3,4,5 (5 é texto, valida se preenchido)
        const obrigatorias = ["questao1","questao3","questao4","questao5"];

        for (let q of obrigatorias) {
            if (q === "questao5") {
                const q5 = document.querySelector(`#q5`);
                if (q5.value.trim() === "") {
                    alert("Responda a questão 5");
                    return;
                }
            } else {
                const selecionado = document.querySelector(`input[name="${q}"]:checked`);
                if (!selecionado) {
                    alert(`Responda a questão ${q.replace("questao","")}`);
                    return;
                }
            }
        }

        // Respostas corretas
        const corretas = {
            questao1: "HTML",
            questao2: "JavaScript",
            questao3: "É a capacidade de uma máquina aprender com dados sem ser explicitamente programada",
            questao4: "A parte do site que o usuário não interage, como o banco de dados e os servidores",
            questao5: "Resposta aberta" // apenas para contabilizar
        };

        let resultado = 0;

        // Questões 1,3,4 -> radios
        ["questao1","questao3","questao4"].forEach(q => {
            const selecionado = document.querySelector(`input[name="${q}"]:checked`);
            if (selecionado.value === corretas[q]) {
                resultado++;
                selecionado.parentElement.style.borderColor = "#22c55e"; // verde na margem
            } else {
                selecionado.parentElement.style.borderColor = "#ef4444"; // vermelho na margem
            }
        });

        // Questão 2 -> select
        const q2 = document.querySelector("#q2");
        if (q2.value === corretas.questao2) {
            resultado++;
            q2.style.borderColor = "#22c55e";
        } else {
            q2.style.borderColor = "#ef4444";
        }

        // Questão 5 -> texto (não pinta nada nos itens)
        const q5 = document.querySelector("#q5");
        if (q5.value.trim() !== "") resultado++;

        // Questão 6 -> checkboxes, opcional
        const q6Checked = document.querySelectorAll('input[name="questao6"]:checked');
        const q6All = document.querySelectorAll('input[name="questao6"]');
        if (q6Checked.length === 0) {
            // Nenhum marcado = correto
            resultado++;
            q6All.forEach(i => i.parentElement.style.borderColor = "#22c55e");
        } else {
            // Qualquer marcado = errado
            q6All.forEach(i => i.parentElement.style.borderColor = "#ef4444");
        }

        // Mostrar feedback
        feedbackSection.innerHTML = `<h3>Você acertou ${resultado} de 6 questões.</h3>`;
        feedbackSection.scrollIntoView({behavior: "smooth"});
    });
});
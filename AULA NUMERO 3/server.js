const http = require('http');
const fs = require('fs');
const PORT = 3000;
const host = '127.0.0.1';

const server = http.createServer((req, res) => {
    const url = req.url;

    // 1. Carregamento de arquivos compartilhados (CSS e JS da Home)
    let cssGeral, jsGeral;
    try {
        cssGeral = fs.readFileSync("style.css", "utf8");
        jsGeral = fs.readFileSync("script.js", "utf8");
    } catch (e) {
        cssGeral = ""; jsGeral = "";
    }

    // --- SISTEMA DE ROTAS ---

    if (url === '/' || url === '/home') {
        // ROTA PRINCIPAL (TABELA DA COPA)
        res.writeHead(200, { "content-type": "text/html; charset=utf8" });
        try {
            const html = fs.readFileSync("index.html", "utf8");
            let paginaFinal = html
                .replace('<link rel="stylesheet" href="style.css">', `<style>${cssGeral}</style>`)
                .replace('<script src="script.js" defer></script>', `<script>${jsGeral}</script>`);
            res.end(paginaFinal);
        } catch (e) {
            res.writeHead(500, { "content-type": "text/html; charset=utf8" });
            res.end("<h1>Erro: index.html não encontrado.</h1>");
        }

    } else if (url === '/sobre') {
        // ROTA SOBRE NÓS
        res.writeHead(200, { "content-type": "text/html; charset=utf8" });
        try {
            const htmlSobre = fs.readFileSync("sobre.html", "utf8");
            
            // Tentamos ler o arquivo sobre.css específico
            let cssSobre;
            try {
                cssSobre = fs.readFileSync("sobre.css", "utf8");
            } catch (e) {
                cssSobre = cssGeral; // Se não houver sobre.css, usa o style.css
            }

            // Injetando o CSS no lugar da tag link do sobre.html
            let paginaSobre = htmlSobre.replace('<link rel="stylesheet" href="sobre.css">', `<style>${cssSobre}</style>`);
            res.end(paginaSobre);
        } catch (e) {
            res.end("<h1>Página Sobre em construção...</h1><a href='/'>Voltar para Home</a>");
        }

    } else if (url === '/contato') {
        // ROTA CONTATO (DESAFIO)
        res.writeHead(200, { "content-type": "text/html; charset=utf8" });
        res.end(`
            <div style="text-align:center; font-family:sans-serif; padding:50px;">
                <h1>Página de Contato</h1>
                <p>E-mail: contato@mundobola2026.com</p>
                <a href="/">Voltar para Home</a>
            </div>
        `);

    } else {
        // ROTA 404 - CARTÃO VERMELHO
        res.writeHead(404, { "content-type": "text/html; charset=utf8" });
        res.end(`
            <div style="text-align:center; font-family:sans-serif; padding:50px;">
                <div style="width:80px; height:120px; background:red; margin:0 auto; border-radius:10px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);"></div>
                <h1 style="color:red; font-size: 40px;">404 - CARTÃO VERMELHO!</h1>
                <p style="font-size: 18px;">Você tentou um drible impossível. Essa rota não existe!</p>
                <a href="/" style="display:inline-block; margin-top:20px; padding:10px 20px; background:#000; color:#fff; text-decoration:none; border-radius:5px;">Voltar para o Campo</a>
            </div>
        `);
    }
});

server.listen(PORT, () => {
    console.log(`\n⚽ PROJETO COPA 2026 RODANDO!`);
    console.log(`🏠 Home: http://${host}:${PORT}/`);
    console.log(`ℹ️ Sobre: http://${host}:${PORT}/sobre`);
    console.log(`📧 Contato: http://${host}:${PORT}/contato`);
    console.log(`🚫 Teste 404: http://${host}:${PORT}/qualquer-coisa\n`);
});
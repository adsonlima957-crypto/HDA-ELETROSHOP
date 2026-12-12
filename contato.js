// Formulário de contato: monta a mensagem e abre o WhatsApp da loja.
const WHATSAPP_LOJA = '5521999829021';

function enviarFormulario(e) {
  e.preventDefault();
  const f = e.target;
  const nome = f.nome.value.trim();
  const email = f.email.value.trim();
  const assunto = f.assunto.value.trim();
  const mensagem = f.mensagem.value.trim();

  const texto =
    `Olá, HDA Eletroshop! Meu nome é ${nome}.\n` +
    `Assunto: ${assunto}\n\n${mensagem}\n\nE-mail para retorno: ${email}`;

  const url = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank', 'noopener');
  document.getElementById('mensagemForm').textContent =
    'Abrimos o WhatsApp com a sua mensagem pronta. É só enviar!';
  f.reset();
}

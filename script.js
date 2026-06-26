// ============================================
//  PORTAL SAÚDE EM FOCO — script.js
// ============================================

/* ---- CADASTRO ---- */
function cadastrar(event) {
  event.preventDefault();

  const nome     = document.getElementById('cadastro-nome').value.trim();
  const email    = document.getElementById('cadastro-email').value.trim();
  const senha    = document.getElementById('cadastro-senha').value;
  const confirma = document.getElementById('cadastro-confirmar-senha').value;
  const cpf      = document.getElementById('cadastro-cpf').value.trim();
  const telefone = document.getElementById('cadastro-telefone').value.trim();
  const rua      = document.getElementById('cadastro-rua').value.trim();
  const numero   = document.getElementById('cadastro-numero').value.trim();
  const bairro   = document.getElementById('cadastro-bairro').value.trim();
  const cidade   = document.getElementById('cadastro-cidade').value.trim();
  const nascimento = document.getElementById('cadastro-nascimento') ? document.getElementById('cadastro-nascimento').value : '';

  if (senha !== confirma) { mostrarErro('As senhas não coincidem.'); return; }
  if (senha.length < 6)   { mostrarErro('A senha deve ter pelo menos 6 caracteres.'); return; }
  if (!/^\d+$/.test(numero)) { mostrarErro('O número da casa deve conter apenas dígitos.'); return; }

  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  if (usuarios.some(u => u.email === email)) {
    mostrarErro('Este e-mail já está cadastrado.');
    return;
  }

  const enderecoCompleto = `Rua ${rua}, nº ${numero}, Bairro ${bairro}, ${cidade}`;
  usuarios.push({ nome, email, senha, cpf, telefone, endereco: enderecoCompleto, nascimento });
  localStorage.setItem('usuarios', JSON.stringify(usuarios));

  alert(`✅ Cadastro realizado com sucesso, ${nome}!\n\nAgora faça login para acessar o portal.`);
  window.location.href = 'index.html';
}

/* ---- LOGIN ---- */
function login(event) {
  event.preventDefault();

  const userEmail = document.getElementById('login-usuario').value.trim();
  const userSenha = document.getElementById('login-senha').value;

  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const usuarioValido = usuarios.find(u => u.email === userEmail && u.senha === userSenha);

  if (usuarioValido) {
    localStorage.setItem('usuarioLogado', JSON.stringify(usuarioValido));
    window.location.href = 'menu.html';
  } else {
    mostrarErro('E-mail ou senha inválidos. Verifique e tente novamente.');
  }
}

/* ---- VERIFICAR LOGIN (protege páginas) ---- */
function verificarLogin() {
  const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
  if (!usuarioLogado) return null;
  const el = document.getElementById('saudacao');
  if (el) el.textContent = `Olá, ${usuarioLogado.nome}! Seja bem-vindo(a) ao Portal Saúde em Foco. 👋`;
  return usuarioLogado;
}

/* ---- LOGOUT ---- */
function logout() {
  localStorage.removeItem('usuarioLogado');
  window.location.href = 'index.html';
}

/* ---- DADOS DO USUÁRIO (menu.html) ---- */
function mostrarDadosUsuario() {
  const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
  if (!usuarioLogado) return;

  const lista = document.getElementById('dados-usuario');
  if (!lista) return;

  const campos = [
    { label: '👤 Nome',      value: usuarioLogado.nome },
    { label: '📧 E-mail',    value: usuarioLogado.email },
    { label: '🪪 CPF',       value: usuarioLogado.cpf },
    { label: '📞 Telefone',  value: usuarioLogado.telefone },
    { label: '🏠 Endereço', value: usuarioLogado.endereco },
  ];
  if (usuarioLogado.nascimento) {
    campos.splice(3, 0, { label: '🎂 Nascimento', value: formatarData(usuarioLogado.nascimento) });
  }

  lista.innerHTML = campos.map(c => `
    <li>
      <strong>${c.label}:</strong>
      <span>${c.value || '—'}</span>
    </li>`).join('');
}

/* ---- HELPERS ---- */
function mostrarErro(msg) {
  const div = document.getElementById('erro-msg');
  if (div) {
    div.textContent = msg;
    div.style.display = 'flex';
    setTimeout(() => { div.style.display = 'none'; }, 5000);
  } else {
    alert(msg);
  }
}

function formatarData(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/* ---- MÁSCARA CPF ---- */
function mascaraCPF(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 11);
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d)/, '$1.$2');
  v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  input.value = v;
}

/* ---- MÁSCARA TELEFONE ---- */
function mascaraTel(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 11);
  if (v.length <= 10) {
    v = v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  } else {
    v = v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
  }
  input.value = v.trim().replace(/-$/, '');
}

/* ---- HAMBURGER MENU ---- */
function toggleMenu() {
  const nav = document.getElementById('nav-links');
  if (nav) nav.classList.toggle('aberto');
}

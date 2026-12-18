import React, { useEffect, useMemo, useRef, useState } from "react";

// Dados do salão: troque apenas este objeto para adaptar o site a outro estabelecimento.
const SITE = {
  nome: "Regina Cabeleireira",
  bairro: "Santa Mônica",
  cidade: "Uberlândia, MG",
  apresentacao: [
    "Salão unissex no Santa Mônica, em Uberlândia.",
    "Atendimento com hora marcada.",
  ],
  faixaTexto: "Regina Cabeleireira · Santa Mônica · Uberlândia",
  endereco:
    "Av. Dr. Laerte Vieira Gonçalves, 272, Santa Mônica, Uberlândia - MG",
  telefone: "(34) 3219-9018",
  mapaUrl:
    "https://www.google.com/maps/search/?api=1&query=Regina+Cabeleireira+Santa+Monica+Uberlandia",
  whatsapp: "5534996875930",
  instagram: null,
  horarios: [
    ["Sexta", "a partir das 7h30"],
    ["Demais dias", "agende pelo WhatsApp"],
  ],
  avaliacao: { nota: 4.7 },
  especialidades: [
    "Corte",
    "Selagem",
    "Coloração",
    "Escova",
    "Manicure",
    "Pedicure",
  ],
  heroFoto: {
    src: "/Fotos/cabelo.jpg",
    alt: "Cabelo loiro ondulado",
  },
  fotos: [
    {
      src: "/Fotos/unha-marrom.jpg",
      alt: "Unhas marrons com brilho",
    },
    {
      src: "/Fotos/unha-nude.jpg",
      alt: "Unhas nude",
    },
  ],
  fachada: {
    src: "/Fotos/Captura%20de%20tela%202026-12-17%20225017.jpg",
    alt: "Fachada do salão",
  },
  cores: {
    escuro: "#1F2D3D",
    claro: "#EEF1F4",
    destaque: "#E2604C",
  },
};

const OPCOES_DIA = ["Hoje", "Amanhã", "Esta semana"];
const OPCOES_PERIODO = ["Manhã", "Tarde", "Noite"];

// Divide o nome para destacar a primeira palavra em outra linha no hero
function dividirNome(nome) {
  const partes = nome.trim().split(/\s+/);
  if (partes.length <= 1) return [nome, ""];
  return [partes[0], partes.slice(1).join(" ")];
}

// Formata nota com vírgula no padrão brasileiro (ex.: 4.7 -> "4,7")
function formatarNota(valor) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

// Monta link tel: com código do Brasil a partir do telefone exibido
function montarUrlTelefone(telefone) {
  if (!telefone) return null;
  const digitos = telefone.replace(/\D/g, "");
  if (!digitos) return null;
  return digitos.startsWith("55") ? `tel:+${digitos}` : `tel:+55${digitos}`;
}

// Normaliza o link do Instagram caso exista no objeto SITE
function montarUrlInstagram(valor) {
  if (!valor) return null;
  if (/^https?:\/\//i.test(valor)) return valor;
  const arroba = valor.replace(/^@/, "").trim();
  return arroba ? `https://instagram.com/${arroba}` : null;
}

// Ícones vetoriais simples em SVG (sem uso de emojis)
function IconeWhatsapp({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.3-5.2A8.4 8.4 0 1 1 21 11.5Z" />
      <path d="M9.4 9.2c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c.5.9 1.2 1.6 2.1 2.1l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.7.4-1.7.4-2.8-.1-1.9-.9-3.4-2.4-4.3-4.3-.5-1.1-.5-2.1-.1-2.8Z" />
    </svg>
  );
}

function IconeTelefone({ className = "" }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function IconeSetaDiagonal({ className = "" }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function IconeSetaBaixo({ className = "" }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

function IconeInstagram({ className = "" }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function App() {
  const [pedido, setPedido] = useState("");
  const [dia, setDia] = useState(OPCOES_DIA[0]);
  const [periodo, setPeriodo] = useState(OPCOES_PERIODO[0]);
  const [erroPedido, setErroPedido] = useState("");

  // Controle de visibilidade do botão flutuante de WhatsApp no celular
  const [heroVisivel, setHeroVisivel] = useState(true);
  const [agendarVisivel, setAgendarVisivel] = useState(false);

  const heroRef = useRef(null);
  const agendarRef = useRef(null);
  const campoPedidoRef = useRef(null);
  const faixaTextoRef = useRef(null);
  const faixaSecaoRef = useRef(null);

  const [primeiraLinha, segundaLinha] = useMemo(
    () => dividirNome(SITE.nome),
    []
  );

  // Extrai apenas o nome da cidade antes da vírgula (ex.: "Uberlândia")
  const cidadeCurta = useMemo(() => SITE.cidade.split(",")[0].trim(), []);

  const urlTelefone = useMemo(() => montarUrlTelefone(SITE.telefone), []);
  const urlInstagram = useMemo(() => montarUrlInstagram(SITE.instagram), []);

  // Aplica as cores vindas de SITE.cores como variáveis CSS na raiz da página
  const estiloCores = {
    "--cor-escuro": SITE.cores.escuro,
    "--cor-claro": SITE.cores.claro,
    "--cor-destaque": SITE.cores.destaque,
  };

  // Monta mensagem pronta e codificada para o link do WhatsApp
  const pedidoLimpo = pedido.trim();
  const mensagemPronta = `Oi! Vim pelo site e gostaria de agendar: ${pedidoLimpo}, ${dia.toLowerCase()}, pela ${periodo.toLowerCase()}.`;
  const urlWhatsappPedido = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    mensagemPronta
  )}`;
  const urlWhatsappDireto = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    "Oi! Vim pelo site e gostaria de agendar um horário."
  )}`;

  // Revela seções abaixo da dobra ao rolar, mantendo tudo visível por padrão
  useEffect(() => {
    const blocos = Array.from(document.querySelectorAll(".revelar"));
    if (blocos.length === 0) return undefined;

    const reduzMovimento =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduzMovimento || !window.innerHeight) {
      blocos.forEach((bloco) => bloco.classList.remove("revelar-oculto"));
      return undefined;
    }

    let observador = null;

    const revelarVisiveis = () => {
      const limite = window.innerHeight + 60;
      blocos.forEach((bloco) => {
        if (!bloco.classList.contains("revelar-oculto")) return;
        const ret = bloco.getBoundingClientRect();
        if (ret.top <= limite) {
          bloco.classList.remove("revelar-oculto");
          if (observador) observador.unobserve(bloco);
        }
      });
    };

    // Só esconde inicialmente o que estiver bem abaixo da tela atual
    const limiteInicial = window.innerHeight + 40;
    blocos.forEach((bloco) => {
      const ret = bloco.getBoundingClientRect();
      if (ret.top > limiteInicial) {
        bloco.classList.add("revelar-oculto");
      }
    });

    if ("IntersectionObserver" in window) {
      observador = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
              entrada.target.classList.remove("revelar-oculto");
              observador.unobserve(entrada.target);
            }
          });
        },
        { threshold: 0, rootMargin: "0px 0px 80px 0px" }
      );

      blocos.forEach((bloco) => {
        if (bloco.classList.contains("revelar-oculto")) {
          observador.observe(bloco);
        }
      });
    }

    // Fallback por rolagem e redimensionamento evita qualquer seção presa invisível
    let frameId = null;
    const aoAtualizar = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(() => {
          frameId = null;
          revelarVisiveis();
        });
      }
    };

    revelarVisiveis();
    window.addEventListener("scroll", aoAtualizar, { passive: true });
    window.addEventListener("resize", aoAtualizar, { passive: true });

    return () => {
      if (observador) observador.disconnect();
      window.removeEventListener("scroll", aoAtualizar);
      window.removeEventListener("resize", aoAtualizar);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      blocos.forEach((bloco) => bloco.classList.remove("revelar-oculto"));
    };
  }, []);

  // Observa o hero e a seção "Pedir horário" para esconder o botão flutuante
  useEffect(() => {
    const heroEl = heroRef.current;
    const agendarEl = agendarRef.current;
    if (!heroEl || !agendarEl || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.target === heroEl) {
            setHeroVisivel(entrada.isIntersecting);
          } else if (entrada.target === agendarEl) {
            setAgendarVisivel(entrada.isIntersecting);
          }
        });
      },
      { threshold: 0.05 }
    );

    observador.observe(heroEl);
    observador.observe(agendarEl);
    return () => observador.disconnect();
  }, []);

  // Move a faixa tipográfica com a rolagem usando apenas transform e para com prefers-reduced-motion
  useEffect(() => {
    const faixaEl = faixaTextoRef.current;
    const secaoEl = faixaSecaoRef.current;
    if (!faixaEl || !secaoEl) return undefined;

    const consultaMovimento =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    let frameId = null;

    const atualizarPosicao = () => {
      frameId = null;
      if (consultaMovimento && consultaMovimento.matches) {
        faixaEl.style.transform = "translate3d(0, 0, 0)";
        return;
      }
      const ret = secaoEl.getBoundingClientRect();
      const alturaJanela = window.innerHeight || 1;
      const progresso = (alturaJanela - ret.top) / (alturaJanela + ret.height);
      const limitado = Math.max(0, Math.min(1, progresso));
      // Deslocamento horizontal suave de -2% a -18%
      const deslocamento = -2 - limitado * 16;
      faixaEl.style.transform = `translate3d(${deslocamento}%, 0, 0)`;
    };

    const aoRolar = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(atualizarPosicao);
      }
    };

    const aoAlterarPreferencia = () => {
      atualizarPosicao();
    };

    atualizarPosicao();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar, { passive: true });
    if (consultaMovimento) {
      if (typeof consultaMovimento.addEventListener === "function") {
        consultaMovimento.addEventListener("change", aoAlterarPreferencia);
      } else if (typeof consultaMovimento.addListener === "function") {
        consultaMovimento.addListener(aoAlterarPreferencia);
      }
    }

    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      if (consultaMovimento) {
        if (typeof consultaMovimento.removeEventListener === "function") {
          consultaMovimento.removeEventListener("change", aoAlterarPreferencia);
        } else if (typeof consultaMovimento.removeListener === "function") {
          consultaMovimento.removeListener(aoAlterarPreferencia);
        }
      }
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Preenche o campo de agendamento com o serviço clicado e foca sem interromper a rolagem
  const aoSelecionarServico = (servico) => {
    setPedido(servico);
    setErroPedido("");

    const reduzMovimento =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.setTimeout(
      () => {
        campoPedidoRef.current?.focus({ preventScroll: true });
      },
      reduzMovimento ? 0 : 420
    );
  };

  // Impede envio vazio e orienta de forma acessível antes de abrir o WhatsApp
  const aoClicarEnviar = (evento) => {
    if (!pedidoLimpo) {
      evento.preventDefault();
      setErroPedido("Escreva o que você gostaria de fazer antes de continuar.");
      campoPedidoRef.current?.focus();
      return;
    }
    setErroPedido("");
  };

  const mostrarFlutuante = !heroVisivel && !agendarVisivel;
  const textoFaixa =
    SITE.faixaTexto || `${SITE.nome} · ${SITE.bairro} · ${cidadeCurta}`;
  const temEspecialidades =
    Array.isArray(SITE.especialidades) && SITE.especialidades.length > 0;
  const temFotos = Array.isArray(SITE.fotos) && SITE.fotos.length > 0;
  const temHeroFoto = Boolean(SITE.heroFoto && SITE.heroFoto.src);
  const [apresentacaoPrincipal, apresentacaoComplemento] = Array.isArray(
    SITE.apresentacao
  )
    ? SITE.apresentacao
    : [SITE.apresentacao, ""];

  return (
    <div className="pagina" style={estiloCores}>
      <a className="pular-conteudo" href="#conteudo">
        Pular para o conteúdo
      </a>

      {/* Cabeçalho minimalista */}
      <header className="topo">
        <div className="container topo-interno">
          <a href="#inicio" className="marca">
            <span className="marca-ponto" aria-hidden="true" />
            <span>{SITE.nome}</span>
          </a>

          <nav className="navegacao" aria-label="Navegação principal">
            {temEspecialidades && (
              <a href="#servicos" className="nav-link nav-link-secundario">
                Serviços
              </a>
            )}
            <a href="#como-chegar" className="nav-link nav-link-secundario">
              Como chegar
            </a>
            <a href="#agendar" className="nav-link nav-link-destaque">
              Pedir horário
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* 1. Hero editorial: título expressivo + foto real + selo único de avaliação */}
        <section
          id="inicio"
          ref={heroRef}
          className="hero"
          aria-labelledby="titulo-principal"
        >
          <div
            className={`container hero-grade ${
              temHeroFoto ? "" : "hero-grade-sem-foto"
            }`}
          >
            <div className="hero-conteudo">
              <p className="hero-local entrada-item entrada-1">
                <span className="traco-destaque" aria-hidden="true" />
                {SITE.bairro} · {SITE.cidade}
              </p>

              <h1 id="titulo-principal" className="hero-titulo">
                <span className="linha-mascara">
                  <span className="linha-texto linha-1">{primeiraLinha}</span>
                </span>
                {segundaLinha && (
                  <span className="linha-mascara">
                    <span className="linha-texto linha-2">{segundaLinha}</span>
                  </span>
                )}
              </h1>

              <p className="hero-frase entrada-item entrada-2">
                Salão de beleza no {SITE.bairro}, em {cidadeCurta}.
              </p>

              <div className="hero-acoes entrada-item entrada-3">
                <a href="#agendar" className="botao botao-destaque">
                  <span>Pedir horário</span>
                  <IconeWhatsapp />
                </a>
                <a href="#como-chegar" className="link-textual">
                  <span>Como chegar</span>
                  <IconeSetaBaixo />
                </a>
              </div>
            </div>

            {temHeroFoto ? (
              <div className="hero-midia">
                <div className="hero-moldura entrada-foto">
                  <div className="hero-moldura-fundo" aria-hidden="true" />
                  <figure className="hero-foto-caixa">
                    <img
                      src={SITE.heroFoto.src}
                      alt={SITE.heroFoto.alt}
                      loading="eager"
                      decoding="async"
                    />
                  </figure>

                  {SITE.avaliacao && (
                    <div
                      className="hero-selo entrada-selo"
                      aria-label={`Nota ${formatarNota(
                        SITE.avaliacao.nota
                      )} no Google`}
                    >
                      <span className="hero-selo-nota">
                        {formatarNota(SITE.avaliacao.nota)}
                      </span>
                      <span className="hero-selo-texto">no Google</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              SITE.avaliacao && (
                <div
                  className="hero-selo hero-selo-avulso entrada-selo"
                  aria-label={`Nota ${formatarNota(
                    SITE.avaliacao.nota
                  )} no Google`}
                >
                  <span className="hero-selo-nota">
                    {formatarNota(SITE.avaliacao.nota)}
                  </span>
                  <span className="hero-selo-texto">no Google</span>
                </div>
              )
            )}
          </div>
        </section>

        {/* Faixa tipográfica com movimento na rolagem (para com prefers-reduced-motion) */}
        <div
          className="faixa-cinetica"
          ref={faixaSecaoRef}
          aria-hidden="true"
        >
          <div className="faixa-trilho" ref={faixaTextoRef}>
            <span>{textoFaixa}</span>
            <span className="faixa-separador">/</span>
            <span>{textoFaixa}</span>
            <span className="faixa-separador">/</span>
            <span>{textoFaixa}</span>
            <span className="faixa-separador">/</span>
            <span>{textoFaixa}</span>
          </div>
        </div>

        {/* 2. Apresentação curta e fiel aos dados */}
        <section
          className="secao apresentacao revelar"
          aria-labelledby="titulo-apresentacao"
        >
          <div className="container grade-editorial">
            <p className="rotulo-secao">Sobre</p>
            <div className="coluna-principal">
              <h2 id="titulo-apresentacao" className="apresentacao-texto">
                {apresentacaoPrincipal}
              </h2>
              {apresentacaoComplemento && (
                <p className="apresentacao-complemento">
                  {apresentacaoComplemento}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 3. Serviços em destaque tipográfico (cada item leva ao agendamento já preenchido) */}
        {temEspecialidades && (
          <section
            id="servicos"
            className="secao secao-servicos revelar"
            aria-labelledby="titulo-servicos"
          >
            <div className="container grade-editorial">
              <p className="rotulo-secao">Serviços</p>
              <div className="coluna-principal">
                <h2 id="titulo-servicos" className="sr-only">
                  Serviços
                </h2>
                <ul className="lista-servicos">
                  {SITE.especialidades.map((item) => (
                    <li key={item} className="item-servico">
                      <a
                        href="#agendar"
                        className="link-servico"
                        aria-label={`Pedir horário para ${item}`}
                        onClick={() => aoSelecionarServico(item)}
                      >
                        <span className="servico-nome">{item}</span>
                        <IconeSetaDiagonal className="servico-seta" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* 4. Galeria assimétrica */}
        {temFotos && (
          <section
            className="secao secao-galeria revelar"
            aria-labelledby="titulo-galeria"
          >
            <div className="container">
              <div className="galeria-cabecalho">
                <p className="rotulo-secao">Fotos</p>
                <h2 id="titulo-galeria" className="titulo-secao">
                  Galeria
                </h2>
              </div>

              <div
                className={`galeria-grade ${
                  SITE.fotos.length === 2 ? "galeria-grade-2" : ""
                }`}
              >
                {SITE.fotos.map((foto, indice) => {
                  const src = typeof foto === "string" ? foto : foto.src;
                  const alt =
                    typeof foto === "string"
                      ? `${SITE.nome} — foto ${indice + 1}`
                      : foto.alt || `${SITE.nome} — foto ${indice + 1}`;
                  const classeItem = `galeria-item galeria-item-${
                    (indice % 4) + 1
                  }`;

                  return (
                    <figure key={`${src}-${indice}`} className={classeItem}>
                      <img src={src} alt={alt} loading="lazy" decoding="async" />
                    </figure>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 5. Como chegar: endereço, telefone (tel:), horários, Maps e foto maior da fachada */}
        <section
          id="como-chegar"
          className="secao como-chegar revelar"
          aria-labelledby="titulo-como-chegar"
        >
          <div className="container grade-editorial">
            <p className="rotulo-secao">Localização e horários</p>

            <div className="coluna-principal">
              <h2 id="titulo-como-chegar" className="titulo-secao">
                Como chegar
              </h2>

              <div className="como-chegar-grade">
                <div className="endereco-telefone-bloco">
                  <div className="bloco-info">
                    <h3 className="subrotulo">Endereço</h3>
                    <address className="endereco-texto">{SITE.endereco}</address>
                  </div>

                  {urlTelefone && (
                    <div className="bloco-info">
                      <h3 className="subrotulo">Telefone</h3>
                      <a href={urlTelefone} className="telefone-link">
                        <IconeTelefone className="telefone-icone" />
                        <span>{SITE.telefone}</span>
                      </a>
                    </div>
                  )}
                </div>

                <div className="bloco-info">
                  <h3 className="subrotulo">Horários</h3>
                  <dl className="lista-horarios">
                    {SITE.horarios.map(([rotulo, valor]) => (
                      <div key={rotulo} className="linha-horario">
                        <dt className="horario-dia">{rotulo}</dt>
                        <dd className="horario-valor">{valor}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="bloco-info-acao">
                <a
                  href={SITE.mapaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="botao botao-escuro"
                >
                  <span>Abrir no Google Maps</span>
                  <IconeSetaDiagonal />
                </a>

                {urlInstagram && (
                  <a
                    href={urlInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-textual"
                  >
                    <IconeInstagram />
                    <span>Instagram</span>
                  </a>
                )}
              </div>

              {SITE.fachada && (
                <figure className="fachada-figura">
                  <img
                    src={SITE.fachada.src}
                    alt={SITE.fachada.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              )}
            </div>
          </div>
        </section>

        {/* 6. Pedir horário pelo WhatsApp */}
        <section
          id="agendar"
          ref={agendarRef}
          className="secao-agendar"
          aria-labelledby="titulo-agendar"
        >
          <div className="container agendar-grade revelar">
            <div className="agendar-intro">
              <p className="rotulo-secao rotulo-sobre-escuro">Agendamento</p>
              <h2
                id="titulo-agendar"
                className="titulo-secao titulo-sobre-escuro"
              >
                Pedir horário
              </h2>
              <p className="agendar-descricao">
                Preencha os campos para abrir a conversa pronta no WhatsApp.
              </p>
            </div>

            <div className="agendar-form">
              <div className="campo-grupo">
                <label htmlFor="campo-pedido" className="campo-rotulo">
                  O que você gostaria de fazer?
                </label>
                <textarea
                  ref={campoPedidoRef}
                  id="campo-pedido"
                  className={`campo-texto ${erroPedido ? "campo-com-erro" : ""}`}
                  rows="3"
                  placeholder="Escreva aqui"
                  value={pedido}
                  aria-invalid={erroPedido ? "true" : "false"}
                  aria-describedby={erroPedido ? "erro-pedido" : undefined}
                  onChange={(e) => {
                    setPedido(e.target.value);
                    if (erroPedido && e.target.value.trim()) {
                      setErroPedido("");
                    }
                  }}
                />
                {erroPedido && (
                  <p id="erro-pedido" className="campo-erro" role="alert">
                    {erroPedido}
                  </p>
                )}
              </div>

              <fieldset className="campo-grupo fieldset-limpo">
                <legend className="campo-rotulo">Dia</legend>
                <div className="botoes-escolha">
                  {OPCOES_DIA.map((opcao) => {
                    const ativo = dia === opcao;
                    return (
                      <button
                        key={opcao}
                        type="button"
                        className={`chip-escolha ${ativo ? "ativo" : ""}`}
                        aria-pressed={ativo}
                        onClick={() => setDia(opcao)}
                      >
                        {opcao}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="campo-grupo fieldset-limpo">
                <legend className="campo-rotulo">Período</legend>
                <div className="botoes-escolha">
                  {OPCOES_PERIODO.map((opcao) => {
                    const ativo = periodo === opcao;
                    return (
                      <button
                        key={opcao}
                        type="button"
                        className={`chip-escolha ${ativo ? "ativo" : ""}`}
                        aria-pressed={ativo}
                        onClick={() => setPeriodo(opcao)}
                      >
                        {opcao}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {pedidoLimpo && (
                <p className="previa-mensagem" aria-live="polite">
                  <span className="previa-rotulo">Mensagem:</span> “
                  {mensagemPronta}”
                </p>
              )}

              <div className="agendar-acao">
                <a
                  href={urlWhatsappPedido}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="botao botao-destaque botao-largo"
                  onClick={aoClicarEnviar}
                >
                  <IconeWhatsapp />
                  <span>Enviar pelo WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Rodapé simples */}
      <footer className="rodape">
        <div className="container rodape-interno">
          <p className="rodape-nome">{SITE.nome}</p>
          <p className="rodape-cidade">{SITE.cidade}</p>
        </div>
      </footer>

      {/* Botão flutuante de WhatsApp no celular (oculta quando hero ou agendamento estão visíveis) */}
      <a
        href={urlWhatsappDireto}
        target="_blank"
        rel="noopener noreferrer"
        className={`whatsapp-flutuante ${mostrarFlutuante ? "visivel" : ""}`}
        aria-label="Pedir horário pelo WhatsApp"
        aria-hidden={!mostrarFlutuante}
        tabIndex={mostrarFlutuante ? 0 : -1}
      >
        <IconeWhatsapp />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

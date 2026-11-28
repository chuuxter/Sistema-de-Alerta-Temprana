// src/Modelos/Clasificacion/Componentes/resultadoVark.js
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ESTILOS = {
  V: { nombre: 'Visual', descripcion: 'Aprendes mejor cuando ves la información en forma de imágenes, diagramas y gráficos.' },
  A: { nombre: 'Auditivo', descripcion: 'Aprendes mejor cuando escuchas y conversas sobre los temas.' },
  R: { nombre: 'Lectura/Escritura', descripcion: 'Aprendes mejor cuando lees y escribes la información.' },
  K: { nombre: 'Kinestésico', descripcion: 'Aprendes mejor haciendo: con práctica, ejemplos y experiencias reales.' },
};

const METODOLOGIAS = {
  'Gamificación': 'Aprendes con dinámicas de juego: retos, puntos y competencias amistosas.',
  'Cooperativo': 'Aprendes trabajando en equipo, conversando y ayudándote con tus compañeros.',
  'Aula invertida': 'Estudias el tema antes de la clase (lecturas o videos) y en el aula lo practicas y resuelves dudas.',
  'ABP-mini': 'Aprendes resolviendo un mini proyecto o problema real, aplicando lo que sabes.',
};

function PantallaResultado() {
  const navigate = useNavigate();
  const { state } = useLocation(); // { curso, resultado, grado, vark, reco }

  useEffect(() => {
    if (!state || !state.vark || !state.reco) navigate('/escogerCurso');
  }, [state, navigate]);

  if (!state || !state.vark || !state.reco) return null;

  const { curso, resultado, vark, reco } = state;
  const info = ESTILOS[vark.estilo];
  const probs = Object.entries(vark.probabilidades).sort((a, b) => b[1] - a[1]);
  const probsReco = Object.entries(reco.probabilidades).sort((a, b) => b[1] - a[1]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Tu resultado</h1>
        {curso && <p style={styles.curso}>Curso: {curso}</p>}

        {resultado && (
          <p style={styles.riesgo}>
            Predicción de rendimiento:{' '}
            <strong>{resultado.en_riesgo ? 'posible riesgo académico' : 'probable aprobación'}</strong>
          </p>
        )}

        <div style={styles.estiloBox}>
          <strong style={styles.estiloTitulo}>
            Estilo de aprendizaje: {info ? info.nombre : vark.estilo}
          </strong>
          {info && <p style={styles.texto}>{info.descripcion}</p>}
        </div>

        <div style={styles.recoBox}>
          <strong style={styles.recoTitulo}>
            Metodología recomendada: {reco.metodologia}
          </strong>
          <p style={styles.texto}>{METODOLOGIAS[reco.metodologia]}</p>
        </div>

        <p style={styles.subtitulo}>Probabilidad por metodología</p>
        {probsReco.map(([nombre, p]) => (
          <div key={nombre} style={styles.probFila}>
            <span style={styles.probNombre}>{nombre}</span>
            <div style={styles.barraBg}>
              <div style={{ ...styles.barraFill, width: `${(p * 100).toFixed(0)}%` }} />
            </div>
            <span style={styles.probValor}>{(p * 100).toFixed(0)}%</span>
          </div>
        ))}

        <p style={styles.subtitulo}>Probabilidad por estilo</p>
        {probs.map(([letra, p]) => (
          <div key={letra} style={styles.probFila}>
            <span style={styles.probNombre}>{ESTILOS[letra] ? ESTILOS[letra].nombre : letra}</span>
            <div style={styles.barraBg}>
              <div style={{ ...styles.barraFill, width: `${(p * 100).toFixed(0)}%` }} />
            </div>
            <span style={styles.probValor}>{(p * 100).toFixed(0)}%</span>
          </div>
        ))}

        <p style={styles.nota}>
          Este resultado es una estimación y no un diagnóstico definitivo.
        </p>

        <button style={styles.button} onClick={() => navigate('/escogerCurso')}>
          Volver a escoger curso
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: '#f4f6f8',
    padding: '32px 16px',
    minHeight: '100vh',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    maxWidth: '680px',
    width: '100%',
    alignSelf: 'flex-start',
  },
  title: { fontSize: '28px', marginBottom: '8px', color: '#1a1a1a', textAlign: 'center' },
  curso: { fontSize: '16px', color: '#2563eb', textAlign: 'center', margin: '0 0 8px' },
  riesgo: { fontSize: '14px', color: '#374151', textAlign: 'center', margin: '0 0 20px' },
  estiloBox: {
    backgroundColor: '#f0fdf4',
    border: '1px solid #15803d',
    borderRadius: '8px',
    padding: '16px 20px',
    marginBottom: '16px',
    lineHeight: '1.5',
  },
  estiloTitulo: { color: '#15803d', fontSize: '18px' },
  recoBox: {
    backgroundColor: '#eff6ff',
    border: '1px solid #2563eb',
    borderRadius: '8px',
    padding: '16px 20px',
    marginBottom: '24px',
    lineHeight: '1.5',
  },
  recoTitulo: { color: '#1d4ed8', fontSize: '18px' },
  texto: { fontSize: '14px', color: '#374151', margin: '8px 0 0' },
  subtitulo: { fontSize: '14px', fontWeight: 'bold', color: '#1a1a1a', margin: '16px 0 8px' },
  probFila: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' },
  probNombre: { width: '120px', fontSize: '13px', color: '#374151' },
  barraBg: { flex: 1, height: '8px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' },
  barraFill: { height: '100%', backgroundColor: '#2563eb' },
  probValor: { width: '40px', fontSize: '13px', color: '#6b7280', textAlign: 'right' },
  nota: { fontSize: '12px', color: '#6b7280', margin: '16px 0' },
  button: {
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    padding: '14px 32px',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    width: '100%',
  },
};

export default PantallaResultado;

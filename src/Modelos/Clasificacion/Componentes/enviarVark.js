import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import VarkTest from './preguntasVark.js';

const API_URL = 'http://127.0.0.1:8000';

function ResultadoVark() {
  const navigate = useNavigate();
  const { state } = useLocation();   // { curso, resultado, grado }
  const [enviando, setEnviando] = useState(false);

  // Si alguien entra directo a la URL sin pasar por el cuestionario o sin grado
  useEffect(() => {
    if (!state || !state.grado) navigate('/escogerCurso');
  }, [state, navigate]);

  const post = async (ruta, cuerpo) => {
    const res = await fetch(`${API_URL}${ruta}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo),
    });
    if (!res.ok) throw new Error(`Error ${res.status} en ${ruta}`);
    return res.json();
  };

  const clasificar = async (respuestas) => {
    setEnviando(true);
    try {
      const [vark, reco] = await Promise.all([
        post('/clasificar', { respuestas }),                         // { estilo, probabilidades }
        post('/recomendar', { respuestas, grado: state.grado }),     // { metodologia, probabilidades, conteo_vark }
      ]);
      navigate('/resultado-clasificacion', { state: { ...state, vark, reco } });
    } catch (e) {
      console.error(e);
      alert('No se pudo obtener tu resultado. Intenta de nuevo.');
      setEnviando(false);
    }
  };

  return <VarkTest onFinish={clasificar} enviando={enviando} />;
}

export default ResultadoVark;
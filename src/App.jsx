import { useState } from 'react'
import './App.css'

function App() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [imc, setImc] = useState(null)
  const [classification, setClassification] = useState('')

  const calculateIMC = () => {
    const heightValue = parseFloat(height)
    const weightValue = parseFloat(weight)
    
    if (!heightValue || !weightValue || heightValue <= 0 || weightValue <= 0) {
      alert('Por favor, insira valores válidos para altura e peso.')
      return
    }
    
    const heightInMeters = heightValue / 100
    const imcValue = weightValue / (heightInMeters * heightInMeters)
    setImc(imcValue.toFixed(1))
    classifyIMC(imcValue)
  }

  const classifyIMC = (value) => {
    if (value < 18.5) {
      setClassification('Abaixo do peso')
    } else if (value < 25) {
      setClassification('Peso normal')
    } else if (value < 30) {
      setClassification('Sobrepeso')
    } else if (value < 35) {
      setClassification('Obesidade grau I')
    } else if (value < 40) {
      setClassification('Obesidade grau II')
    } else {
      setClassification('Obesidade grau III')
    }
  }

  const getClassificationColor = () => {
    if (!imc) return ''
    
    const value = parseFloat(imc)
    if (value < 18.5) return '#ffc107'
    if (value < 25) return '#28a745'
    if (value < 30) return '#ff9800'
    if (value < 35) return '#fd7e14'
    if (value < 40) return '#dc3545'
    return '#721c24'
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      
      <div className="form-group">
        <label htmlFor="height">Altura (cm):</label>
        <input
          type="number"
          id="height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Ex: 175"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="weight">Peso (kg):</label>
        <input
          type="number"
          id="weight"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Ex: 68.5"
        />
      </div>
      
      <button onClick={calculateIMC}>Calcular IMC</button>
      
      {imc && (
        <div className="result">
          <h2>Seu Resultado:</h2>
          <div className="imc-value">IMC: {imc}</div>
          <div 
            className="classification" 
            style={{ color: getClassificationColor() }}
          >
            Classificação: {classification}
          </div>
        </div>
      )}
      
      <div className="table-container">
        <h3>Classificação do IMC</h3>
        <table className="table">
          <thead>
            <tr>
              <th>IMC</th>
              <th>Classificação</th>
            </tr>
          </thead>
          <tbody>
            <tr className={classification === 'Abaixo do peso' ? 'current-classification' : ''}>
              <td>Menor que 18,5</td>
              <td>Abaixo do peso</td>
            </tr>
            <tr className={classification === 'Peso normal' ? 'current-classification' : ''}>
              <td>18,5 - 24,9</td>
              <td>Peso normal</td>
            </tr>
            <tr className={classification === 'Sobrepeso' ? 'current-classification' : ''}>
              <td>25 - 29,9</td>
              <td>Sobrepeso</td>
            </tr>
            <tr className={classification === 'Obesidade grau I' ? 'current-classification' : ''}>
              <td>30 - 34,9</td>
              <td>Obesidade grau I</td>
            </tr>
            <tr className={classification === 'Obesidade grau II' ? 'current-classification' : ''}>
              <td>35 - 39,9</td>
              <td>Obesidade grau II</td>
            </tr>
            <tr className={classification === 'Obesidade grau III' ? 'current-classification' : ''}>
              <td>Maior que 40</td>
              <td>Obesidade grau III</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="info">
        <p>O IMC (Índice de Massa Corporal) é uma medida internacional usada para calcular se uma pessoa está no peso ideal.</p>
      </div>
    </div>
  )
}

export default App
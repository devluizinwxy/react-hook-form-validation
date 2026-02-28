import CadastroForm from './CadastroForm'
import './App.css'

function App() {
  return (
    <div className="App">
      <h1 style={{ color: '#646cff' }}>Aula 06 - React Hook Form</h1>
      <p style={{ marginBottom: '30px' }}>Exemplo de formulário com validação integrada.</p>
      
      <CadastroForm />

      <footer style={{ marginTop: '50px', color: '#888', fontSize: '0.8rem' }}>
        Critérios: Registro de campos, Validação e Tratamento de erros.
      </footer>
    </div>
  )
}

export default App
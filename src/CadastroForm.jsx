import { useForm } from "react-hook-form";

function CadastroForm() {
  // Inicializando o hook
  const { register, handleSubmit, formState: { errors } } = useForm();

  // Função disparada ao enviar (se for válido)
  const aoEnviar = (dados) => {
    console.log("Dados do Formulário:", dados);
    alert("Cadastro realizado com sucesso! Confira o console.");
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'left' }}>
      <form onSubmit={handleSubmit(aoEnviar)} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div>
          <label>Nome Completo:</label>
          <input 
            {...register("nome", { required: "O nome é obrigatório" })} 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
          {errors.nome && <span style={{ color: '#ff4d4d', fontSize: '0.8rem' }}>{errors.nome.message}</span>}
        </div>

        <div>
          <label>E-mail:</label>
          <input 
            type="email"
            {...register("email", { 
              required: "E-mail é obrigatório",
              pattern: {
                value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
                message: "E-mail inválido"
              }
            })} 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
          {errors.email && <span style={{ color: '#ff4d4d', fontSize: '0.8rem' }}>{errors.email.message}</span>}
        </div>

        <div>
          <label>Stack Principal:</label>
          <select {...register("stack")} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="fullstack">Fullstack</option>
          </select>
        </div>

        <button type="submit" style={{ 
          padding: '10px', 
          backgroundColor: '#646cff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: 'pointer' 
        }}>
          Enviar Cadastro
        </button>
      </form>
    </div>
  );
}

export default CadastroForm;
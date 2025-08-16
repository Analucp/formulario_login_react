import React from "react";

const FormularioLogin = () => {
    const [usuario, setUsuario] = React.useState('');
    const [contraseña, setContraseña] = React.useState('');

    const handleUsuarioChange = (e) => {
        setUsuario(e.target.value);
    };

    const handleContraseñaChange = (e) => {
        setContraseña(e.target.value);
    };

    const isLoginDisabled = !usuario || !contraseña;

    return (
        <form>
            <div>
                <label htmlFor="usuario">Usuario:</label>
                <input
                    id="usuario"
                    type="text"
                    value={usuario}
                    onChange={handleUsuarioChange}
                    data-testid="usuario-input"
                />
            </div>
            <div>
                <label htmlFor="contraseña">Contraseña:</label>
                <input
                    id="contraseña"
                    type="password"
                    value={contraseña}
                    onChange={handleContraseñaChange}
                    data-testid="password-input"
                />
            </div>
            <button disabled={isLoginDisabled} data-testid="login-button">
                Login
            </button>
        </form>
    );
};

export default FormularioLogin;
import { render, screen, fireEvent } from '@testing-library/react';
import FormularioLogin from '../FormularioLogin';

describe('FormularioLogin', () => {
    test('el botón de Login debe estar deshabilitado inicialmente', () => {
        render(<FormularioLogin />);
        const botonLogin = screen.getByRole('button', { name: /login/i });
        expect(botonLogin).toBeDisabled();
    });

    test('El botón de login se habilita cuando ambos campos tienen contenido', () => {
        render(<FormularioLogin />);
        
        const usuarioInput = screen.getByLabelText(/usuario/i);
        const passwordInput = screen.getByLabelText(/contraseña/i);
        const loginButton = screen.getByRole('button', { name: /login/i });

        // Verificar que inicialmente está deshabilitado
        expect(loginButton).toBeDisabled();

        // Simular entrada en solo un campo
        fireEvent.change(usuarioInput, { target: { value: 'testuser' } });
        expect(loginButton).toBeDisabled();

        // Simular entrada en el otro campo
        fireEvent.change(passwordInput, { target: { value: 'testpass' } });
        expect(loginButton).not.toBeDisabled();
    });
});
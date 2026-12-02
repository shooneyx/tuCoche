import styled from "@emotion/styled";
import type { Theme } from "@emotion/react";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Modal = styled.div`
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    background: rgba(0, 0, 0, 0.6);
`;

const ContenidoModal = styled.div`
    width: 100%;
    max-width: 400px;
    padding: 25px;
    border-radius: 12px;
    background: ${colores('fondoBlanco')};
    color: ${colores('colorLetraLogo')};
    text-align: center;

    h2 {
        margin-top: 0;
    }

    p {
        margin-bottom: 25px;
    }

    button {
        background-color: ${colores('colorLogo')};
        border: none;
        border-radius: 4px;
        color: ${colores('letrasBlancas')};
        padding: 10px;
        margin-left: 5px;
        font-size: 15px;
        font-weight: bold;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        cursor: pointer;
    }

    button:last-of-type {
        background-color: #dc2626;

        &:hover {
            background-color: #b91c1c;
        }
    }
`;

interface Props {
    onClose: () => void;
    onConfirmar: () => void;
}

function ModalEliminar({ onClose, onConfirmar }: Props) {
    return (
        <Modal>
            <ContenidoModal>
                <h2>Eliminar coche</h2>

                <p>¿Estás seguro de que quieres eliminar este coche?</p>

                <button onClick={onClose}>Cancelar</button>
                <button onClick={onConfirmar}>Eliminar</button>
            </ContenidoModal>
        </Modal>
    );
}

export default ModalEliminar;

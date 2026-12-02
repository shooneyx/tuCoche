import styled from "@emotion/styled";
import type { Theme } from "@emotion/react";
import type { ReactNode } from "react";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Contenedor = styled.div`
    position: relative;
    width: 90%;
    max-width: 480px;
    margin: 110px auto 60px;
    padding: 80px 40px 40px;
    box-sizing: border-box;
    background-color: ${colores('fondoBlanco')};
    color: ${colores('colorLogo')};
    border: 1px solid ${colores('bordeAzul')};
    border-radius: 24px;
    box-shadow: 0 8px 25px rgba(23, 37, 84, 0.12);
    display: flex;
    flex-direction: column;
    gap: 20px;

    h1 {
        color: ${colores('colorLogo')};
        text-align: center;
        font-size: 28px;
        margin: 0 0 10px;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 18px;
        width: 100%;
    }

    form > div {
        display: flex;
        flex-direction: column;
        gap: 18px;
    }

    label {
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 15px;
        color: ${colores('colorLogo')};
    }

    input, select {
        width: 100%;
        box-sizing: border-box;
        height: 52px;
        padding: 0 16px;
        font-size: 16px;
        font-family: inherit;
        color: ${colores('colorLetraLogo')};
        background-color: #e5e7eb;
        border: none;
        border-radius: 6px;

        &:focus {
            outline: 2px solid ${colores('colorLogo')};
        }
    }

    select {
        cursor: pointer;
        appearance: none;
        padding-right: 44px;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%234b5563' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 16px center;
    }

    option {
        color: ${colores('colorLetraLogo')};
        background-color: ${colores('fondoBlanco')};
    }

    p {
        margin: 0;
        text-align: center;
        font-size: 15px;
    }
`;

interface Props {
    children: ReactNode;
}

function ContenedorForm({ children }: Props) {
    return (
        <Contenedor>
            {children}
        </Contenedor>
    );
}

export default ContenedorForm;

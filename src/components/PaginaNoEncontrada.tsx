import styled from "@emotion/styled";
import type { Theme } from "@emotion/react";

const colores = (propiedad: keyof Theme['colors']) =>
    ({ theme }: { theme: Theme }) => theme.colors[propiedad];

const Pagina = styled.div`
    margin-top: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 24px;
    box-sizing: border-box;
    text-align: center;

    h1 {
        margin: 0;
        font-size: 120px;
        font-weight: 800;
        line-height: 1;
        color: ${colores('colorLogo')};
    }

    p {
        margin: 0;
        font-size: 22px;
        color: ${colores('colorLetraLogo')};
        padding-top: 14px;
        border-top: 4px solid ${colores('fondoAzul')};
    }
`

function PaginaNoEncontrada(){
    return(
        <>
            <Pagina>
                <h1>404</h1>
                <p>Página no encontrada</p>
            </Pagina>
        </>
    )
}
export default PaginaNoEncontrada;
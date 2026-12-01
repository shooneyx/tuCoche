import { Global, css } from '@emotion/react';

function EstiloGlobal() {
    return (
        <Global
            styles={css`
                /* Estilo global -> sin bordes */
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                html, body, #root {
                    width: 100%;
                    min-height: 100%;
                }
            `}
        />
    );
}

export default EstiloGlobal;
declare module '@emotion/react' {
    export interface Theme {
        colors: {
            fondoAzul: string;
            fondoBlanco: string;
            letrasBlancas: string;
            letrasNegras: string;
            bordeAzul: string;
            bordeNegro: string;
            hoverBlanco: string;
            azulTabla: string;
            botonAzul: string;
        };
    }
}

const theme = {
    colors: {
        fondoAzul: '#5CBEFF',
        fondoBlanco: '#FFFFFF',
        letrasBlancas: '#FFFFFF',
        letrasNegras: '#000000',
        bordeAzul: '#5CBEFF',
        bordeNegro: '#000000',
        hoverBlanco: '#EEEEEE',
        azulTabla: '#0e81ce',
        botonAzul: '#5CBEFF',
    }
};
export default theme;
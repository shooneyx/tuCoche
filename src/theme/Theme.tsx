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
            colorLogo: string;
            colorLetraLogo: string;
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
        hoverBlanco: '#ffffff',
        azulTabla: '#1E40AF',
        botonAzul: '#5CBEFF',
        colorLogo: '#172554',
        colorLetraLogo: '#1f2937',
    }
};
export default theme;
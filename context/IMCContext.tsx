import React, {
  createContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface IMCContextType {
  peso: number;
  setPeso: (peso: number) => void;
  altura: number;
  setAltura: (altura: number) => void;
  imc: string;
  categoria: string;
}

export const IMCContext = createContext<IMCContextType>(
  {} as IMCContextType
);

interface IMCProviderProps {
  children: ReactNode;
}

export const IMCProvider = ({ children }: IMCProviderProps) => {
  const [peso, setPeso] = useState<number>(70);
  const [altura, setAltura] = useState<number>(1.7);
  const [imc, setImc] = useState<string>("0");
  const [categoria, setCategoria] = useState<string>("");

  useEffect(() => {
    const resultado = peso / (altura * altura);
    setImc(resultado.toFixed(2));

    if (resultado < 18.5) {
      setCategoria("Bajo peso");
    } else if (resultado < 25) {
      setCategoria("Peso normal");
    } else if (resultado < 30) {
      setCategoria("Sobrepeso");
    } else {
      setCategoria("Obesidad");
    }
  }, [peso, altura]);

  return (
    <IMCContext.Provider
      value={{
        peso,
        setPeso,
        altura,
        setAltura,
        imc,
        categoria,
      }}
    >
      {children}
    </IMCContext.Provider>
  );
};
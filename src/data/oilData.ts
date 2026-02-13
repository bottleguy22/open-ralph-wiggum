export type OilInfo = {
  company: string;
  production: string;
  marketCap: string;
  historicalNotes: string;
  price?: number;
  reserves?: string;
  companyOverview?: any;
};

export const oilData: Record<string, OilInfo> = {
  Brazil: {
    company: "Petrobras",
    production: "3.4 milhões de barris/dia",
    marketCap: "US$ 95 bi",
    historicalNotes: "Petrobras foi fundada em 1953 sob o governo de Getúlio Vargas. A empresa descobriu o maior campo de petróleo do Brasil, o pré-sal, em 2006, transformando o país em um produtor global significativo.",
  },
  "United States": {
    company: "ExxonMobil",
    production: "12.1 milhões de barris/dia",
    marketCap: "US$ 420 bi",
    historicalNotes: "A indústria petrolífera dos EUA começou com a descoberta de petróleo na Pensilvânia em 1859. ExxonMobil formou-se em 1999 através da fusão da Exxon e Mobil, ambas com raízes na Standard Oil de Rockefeller.",
  },
  "Saudi Arabia": {
    company: "Saudi Aramco",
    production: "10.5 milhões de barris/dia",
    marketCap: "US$ 2.0 tri",
    historicalNotes: "Saudi Aramco foi fundada em 1933 como California Arabian Standard Oil Company. Possui as maiores reservas de petróleo do mundo e é a empresa mais valiosa globalmente, com a descoberta do campo de Ghawar em 1948.",
  },
  Russia: {
    company: "Rosneft",
    production: "10.8 milhões de barris/dia",
    marketCap: "US$ 85 bi",
    historicalNotes: "A indústria petrolífera russa remonta ao Império Russo. Rosneft foi privatizada nos anos 1990 e renacionalizada em 2004, tornando-se a maior produtora de petróleo da Rússia com vastas reservas na Sibéria.",
  },
  Norway: {
    company: "Equinor",
    production: "2.0 milhões de barris/dia",
    marketCap: "US$ 85 bi",
    historicalNotes: "Equinor (antiga Statoil) foi fundada em 1972 após a descoberta de petróleo no Mar do Norte. A Noruega utilizou receitas petrolíferas para criar o maior fundo soberano do mundo, investindo para o futuro do país.",
  },
  // Additional countries for enhanced functionality
  Canada: {
    company: "Suncor Energy",
    production: "2.3 milhões de barris/dia",
    marketCap: "US$ 65 bi",
    historicalNotes: "A indústria petrolífera do Canadá desenvolveu-se principalmente com as areias betuminosas de Alberta. Suncor Energy, fundada em 1919, foi pioneira na extração de petróleo das areias betuminosas, tornando-se uma das maiores produtoras do país.",
  },
  China: {
    company: "CNPC (China National Petroleum Corporation)",
    production: "4.8 milhões de barris/dia",
    marketCap: "US$ 1.2 tri",
    historicalNotes: "A CNPC foi fundada em 1988 e é controlada pelo governo chinês. É a maior empresa de petróleo e gás da China, operando extensivamente no país e internacionalmente. A PetroChina, sua subsidiária listada, é uma das maiores empresas do mundo por capitalização de mercado.",
  },
  "United Kingdom": {
    company: "BP",
    production: "2.1 milhões de barris/dia",
    marketCap: "US$ 110 bi",
    historicalNotes: "BP (British Petroleum) foi fundada em 1909 como Anglo-Persian Oil Company. A empresa cresceu tornando-se uma das 'sete irmãs' do petróleo e continua sendo uma das maiores empresas de energia do mundo, com operações globais e significativas descobertas no Mar do Norte.",
  },
  "United Arab Emirates": {
    company: "ADNOC (Abu Dhabi National Oil Company)",
    production: "3.0 milhões de barris/dia",
    marketCap: "US$ 750 bi",
    historicalNotes: "ADNOC foi estabelecida em 1971 após a independência dos Emirados Árabes Unidos. Controlada pelo governo de Abu Dhabi, a empresa possui vastas reservas de petróleo e gás, sendo uma das produtoras mais eficientes do Oriente Médio com tecnologia avançada de recuperação.",
  },
  Kuwait: {
    company: "Kuwait Petroleum Corporation",
    production: "2.4 milhões de barris/dia",
    marketCap: "US$ 150 bi",
    historicalNotes: "A indústria petrolífera do Kuwait começou em 1934 com a descoberta do campo de Burgan. A Kuwait Petroleum Corporation foi formada em 1980 como empresa estatal integrada. O país possui uma das maiores reservas de petróleo per capita do mundo.",
  },
};

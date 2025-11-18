function CardProduto({ nome, preco, imagem, detalhes }) {
    const [ativo, setAtivo] = React.useState(false);
  
    const toggleDetalhes = () => setAtivo(!ativo);
  
    return (
      <div className="card-produto" onClick={toggleDetalhes}>
        <img src={imagem} className="produto-imagem" alt={nome} />
        <h2>{nome}</h2>
        <p>{preco}</p>
        {ativo && (
          <div>
            <p><strong>Descrição:</strong> {detalhes.descricao}</p>
            <p><strong>Cor:</strong> {detalhes.cor}</p>
          </div>
        )}
      </div>
    );
  }
  
  function App() {
    const produtos = [
      {
        nome: "Tênis Esportivo",
        preco: "R$:199.90",
        imagem: "https://imgmarketplace.lojasrenner.com.br/20001/2764/7010704419265/7510709112460/0.jpeg",
        detalhes: {
          descricao: "Tênis esportivo confortável, ideal para corridas.",
          cor: "Preto e Branco",
        }
      },
      {
        nome: "Smartwatch Geração 5",
        preco: "R$:850.00",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg5iUHtbISp4Gco2aSya6bg8N3NLFR-2NT3g&s",
        detalhes: {
          descricao: "Smartwatch com monitoramento de saúde.",
          cor: "Preto",
        }
      },
      {
        nome: "Fone Bluetooth",
        preco: "R$:349.50",
        imagem: "https://www.havan.com.br/media/catalog/product/cache/73a52df140c4d19dbec2b6c485ea6a50/f/o/fone-de-ouvido-bluetooth-t520-jbl_845631.webp",
        detalhes: {
          descricao: "Fone sem fio com qualidade de som JBL.",
          cor: "Preto",
        }
      }
    ];
  
    return (
      <div className="container">
        {produtos.map((produto, index) => (
          <CardProduto key={index} {...produto} />
        ))}
      </div>
    );
  }
  
  ReactDOM.render(<App />, document.getElementById('root'));
  
const lista_produto = {
    itens: {
        titulo: "Veja nossos produtos!",
        lista: [
            {
                id: 1,
                nome: "Jogos de banheiro",
                descricao: "Contém capa para tampa, tapete e porta papel",
                imagem: require('../../assets/produtos/produto01.jpeg'),
                slider: [
                    require('../../assets/produtos/pano_prato/produto1.jpeg'),
                    require('../../assets/produtos/pano_prato/produto2.jpeg'),
                    require('../../assets/produtos/pano_prato/produto3.jpeg'),
                    require('../../assets/produtos/pano_prato/produto4.jpeg'),
                    require('../../assets/produtos/pano_prato/produto5.jpeg'),
                ],
            },
            {
                id: 2,
                nome: "Jogo Americano",
                descricao: "4pcs. Temos outros modelos e cores.",
                imagem: require('../../assets/produtos/produto01.jpeg'),
                slider: [
                    require('../../assets/produtos/pano_prato/produto1.jpeg'),
                    require('../../assets/produtos/pano_prato/produto2.jpeg'),
                    require('../../assets/produtos/pano_prato/produto3.jpeg'),
                    require('../../assets/produtos/pano_prato/produto4.jpeg'),
                    require('../../assets/produtos/pano_prato/produto5.jpeg'),
                ],
            },
        ]
    }
}
export default lista_produto;
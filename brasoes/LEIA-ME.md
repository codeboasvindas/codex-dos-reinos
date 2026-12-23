# Brasões das casas

Os brasões que o site mostra ficam em `public/emblemas/casas/<id_casa>.svg`.
O endereço de cada um está na coluna `url_brasao` da aba `casas` da planilha.

Esta pasta guarda o código que os desenha, para poder corrigir ou criar outros:

- `kit.py`: escudo, coroa, faixa do lema, estrelas, ondas e outras peças
- `reais.py`: as 11 casas reais
- `romanovia.py`: vassalas de Romanovia e a Casa Sorel (`sorel.py`)
- `merithia.py`: ramos Medísio e vassalas de Merithia
- `pecas.py`: peças usadas nas casas (torres, navios, animais, armas)
- `borghya.py`, `borgum.py`, `tudora.py`, `garone.py`, `vahrin.py`, `zolernia.py`, `trastaria.py`, `orsin.py`, `bragancia.py`: vassalas de cada reino
- `pranchas/`: imagens com todos os brasões de cada grupo

Para gerar de novo:

    pip install fonttools brotli playwright && playwright install chromium
    cd brasoes && for a in reais romanovia merithia borghya borgum tudora garone vahrin zolernia trastaria orsin bragancia; do python3 $a.py; done

Os arquivos saem em `brasoes/out/`. Copie os que mudaram para `public/emblemas/casas/`.

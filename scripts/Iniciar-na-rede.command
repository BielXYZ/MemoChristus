#!/bin/zsh
cd -- "${0:A:h:h}" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
echo "MemoChristus"
echo "No celular, use o mesmo Wi-Fi do Mac e abra o endereço indicado em Network."
echo "Mantenha a janela aberta durante o uso. Para encerrar, pressione Control + C."
npm run preview -- --host 0.0.0.0 --port 4173 --strictPort

# Cómo correr Ollama para DevfSeek

1. Instala Ollama: https://ollama.com/download
2. Descarga el modelo ligero de DeepSeek R1 (~1.1 GB):

   ```bash
   ollama pull deepseek-r1:1.5b
   ```

3. Asegúrate de que esté corriendo (`ollama serve`). La app le habla a `http://localhost:11434`.

Si tienes otros modelos instalados también salen en el selector de arriba a la derecha.

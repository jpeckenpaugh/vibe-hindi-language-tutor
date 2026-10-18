FROM mcr.microsoft.com/playwright:v1.55.0-noble

# Install ffmpeg, hardware acceleration libs, and Indic/Devanagari/Kannada system fonts
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    libgl1 \
    libgl1-mesa-dri \
    fonts-noto-core \
    fonts-indic \
    fonts-freefont-ttf \
    fonts-deva \
    fonts-knda \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /runner
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY runner.mjs ./
ENTRYPOINT ["node", "runner.mjs"]

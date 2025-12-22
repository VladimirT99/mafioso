# Project NVM configuration

This repository includes a `.nvmrc` file specifying Node.js version 22. To use it manually run:

    nvm use

Optional: to automatically switch Node versions when you cd into this project, add the following to your shell config (e.g., `~/.zshrc`):

```sh
# automatically use node version from .nvmrc when entering a directory
autoload -U add-zsh-hook
load-nvmrc() {
  if [ -f ".nvmrc" ]; then
    nvm use || true
  fi
}
add-zsh-hook chpwd load-nvmrc
load-nvmrc
```

This is optional — `.nvmrc` alone allows `nvm use` to pick up the correct version without typing the version number.

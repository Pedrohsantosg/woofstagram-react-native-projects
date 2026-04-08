# Projeto 07 - Signup Form (Woofstagram)

Este projeto implementa o formulario completo do PDF 7 com:

- componente reutilizavel de input com label
- formulario nativo com useState
- formulario com Formik
- validacao de confirmacao de senha
- suporte a telas menores com ScrollView

## Arquitetura

```text
project-07-signup-form/
|-- App.js
`-- src/
    |-- components/
    |   `-- InputWithLabel.js
    |-- forms/
    |   |-- NativeSignupForm.js
    |   `-- FormikSignupForm.js
    |-- shared/
    |   `-- initialValues.js
    `-- styles/
        `-- styles.js
```

## Como rodar

Pre-requisitos:
- Node.js instalado
- npm ou yarn
- Expo CLI via npx

Se esta pasta ainda nao tem projeto Expo completo (package.json), crie com:

```bash
npx create-expo-app@latest temp-app
```

Depois copie os arquivos deste projeto para a pasta criada e instale o Formik:

```bash
npm install formik
npm start
```

Se voce ja tiver package.json nesta pasta, rode apenas:

```bash
npm install
npm install formik
npm start
```

No app aberto, use o switch "Usar Formik" para alternar entre as duas implementacoes.

$env:PATH = "C:\Users\nine\.toolchains\node26;" + $env:PATH
$env:TIXXIN_DEV_TIMEOUT_MS = "86400000"
Set-Location 'E:\Blog\TixXinBlog'
& "C:\Users\nine\.toolchains\node26\node.exe" "C:\Users\nine\AppData\Local\node\corepack\v1\pnpm\9.15.0\bin\pnpm.cjs" dev:all *>> "$env:TEMP\devall7.log"

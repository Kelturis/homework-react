const fs = require('fs')
const path = require('path')

const projectRoot = path.resolve(__dirname, '..')
const buildDir = path.join(projectRoot, 'build')

for (const name of fs.readdirSync(buildDir)) {
    fs.cpSync(path.join(buildDir, name), path.join(projectRoot, name), {
        recursive: true,
        force: true,
    })
}

fs.writeFileSync(path.join(projectRoot, '.nojekyll'), '')
console.log('Build copied to the repository root')

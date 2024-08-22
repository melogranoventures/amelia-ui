import fs from 'fs'
import path from 'path'

/*
  The 'modify-maz-icons-files' plugin was added to address an issue where
  Vue's lifecycle hooks were firing twice. 

  This was happening because the index.js file was being called again. 
  The plugin checks for any file containing specific Maz-UI icon names in 
  its name within the 'dist/chunks' directory and empties its content.

  This specific issue was caused by components from Maz-UI, which include 
  various icon files. 
  The plugin ensures that the content of these files is cleared after the build 
  process, preventing the index.js file from being called twice. 

  By clearing the content of these specific files after the build, we 
  prevent the Vue lifecycle hooks (like onMount and onBeforeMount) from 
  firing multiple times unnecessarily.
*/

export default function modifyMazIconsFiles() {
  // Define an array of icon names to match
  const iconsToModify = ['chevron-down', 'magnifying-glass', 'no-symbol', 'eye-slash', 'eye']

  return {
    name: 'modify-maz-icons-files',
    apply: 'build',
    enforce: 'post',
    writeBundle() {
      const assetsDir = path.resolve(__dirname, '../dist/chunks')
      fs.readdirSync(assetsDir).forEach((file) => {
        // If the file name contains any of the defined icons, empty its content
        if (iconsToModify.some((icon) => file.includes(icon))) {
          const filePath = path.join(assetsDir, file)
          fs.writeFileSync(filePath, '', 'utf-8')
        }
      })
    }
  }
}

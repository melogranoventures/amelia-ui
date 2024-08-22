import fs from 'fs'
import path from 'path'

/*
  The 'modify-chevron-down-file' plugin was added to address an issue where
  Vue's lifecycle hooks were firing twice. 

  This was happening because the index.js file was being called again. 
  The plugin checks for any file containing 'chevron-down' in 
  its name within the 'dist/chunks' directory and empties its content.

  This specific issue was caused by the 'MazPhoneNumberInput' component 
  from Maz-UI, which includes a 'chevron-down' icon file. The plugin 
  ensures that the content of these files is cleared after the build 
  process, preventing the index.js file from being called twice. 

  By clearing the content of these specific files after the build, we 
  prevent the Vue lifecycle hooks (like onMount and onBeforeMount) from 
  firing multiple times unnecessarily.
*/
export default function modifyChevronFiles() {
  return {
    name: 'modify-chevron-down-file',
    apply: 'build',
    enforce: 'post',
    writeBundle() {
      const assetsDir = path.resolve(__dirname, '../dist/chunks')
      fs.readdirSync(assetsDir).forEach((file) => {
        // If the file name contains 'chevron-down', empty its content
        if (file.includes('chevron-down')) {
          const filePath = path.join(assetsDir, file)
          fs.writeFileSync(filePath, '', 'utf-8')
        }
      })
    }
  }
}

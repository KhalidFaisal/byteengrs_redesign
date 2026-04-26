import os
import re

src_dir = r"c:\Users\Pb\.gemini\antigravity\scratch\byteengrs_redesign\src"

for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith('.jsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Check if file uses motion component
            if re.search(r'<motion\.', content):
                # Check if it already imports motion
                if not re.search(r'import\s+\{[^}]*\bmotion\b[^}]*\}\s+from\s+[\'"]framer-motion[\'"]', content):
                    # It needs motion. Does it already import something from framer-motion?
                    if re.search(r'import\s+\{([^}]+)\}\s+from\s+[\'"]framer-motion[\'"]', content):
                        # Replace the existing framer-motion import
                        content = re.sub(r'import\s+\{([^}]+)\}\s+from\s+[\'"]framer-motion[\'"]', r'import { \1, motion } from "framer-motion";', content)
                    else:
                        # Add the import at the top
                        content = "import { motion } from 'framer-motion';\n" + content
                    
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    print(f"Fixed {file}")

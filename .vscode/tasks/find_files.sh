#!/bin/bash

# Script: find_files.sh
# Description: Groups files in the git repository by their parent directory and outputs the result as JSON.
# The script excludes hidden files (those starting with '.') and root-level files.
# Output format: { "directory_name": ["file_path"] }

# Set up logging
LOG_DIR=".vscode/logs"
LOG_FILE="${LOG_DIR}/find_files.log"
mkdir -p "$LOG_DIR"

# Function to write timestamped log messages
log() {
  echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" >> "$LOG_FILE"
}

# Clear previous log and start new session
> "$LOG_FILE"
log "Starting script"

# Debug: List all files tracked by git
all_files=$(git ls-files)
log "All files found by git ls-files:"
echo "$all_files" | while read -r line; do
    log "Found file: $line"
done

# Get list of non-hidden files using git ls-files
# grep -v "^\." excludes files starting with a dot
files=$(git ls-files | grep -v "^\.")

# Process each file and group by parent directory
declare -A groups
while IFS= read -r file; do
    dir=$(dirname "$file")    # Get parent directory path
    base=$(basename "$dir")   # Extract directory name

    log "Processing file: $file"
    log "Directory: $dir"
    log "Base: $base"

    # Skip files in the root directory
    if [ "$dir" = "." ]; then
        log "Skipping root-level file: $file"
        continue
    fi

    # Add file to the corresponding group in the JSON object
    groups["$base"]+=("$file")
    log "Added $file to group $base"

done <<< "$files"

# Output JSON
echo "{"
first_group=true
for group in "${!groups[@]}"; do
    if [ "$first_group" = false ]; then
        echo ","
    fi
    first_group=false
    
    echo "  \"$group\": ["
    first_file=true
    for file in "${groups[$group][@]}"; do
        if [ "$first_file" = false ]; then
            echo ","
        fi
        first_file=false
        echo "    \"$file\""
    done
    echo "  ]"
done
echo "}"

log "Finished script"
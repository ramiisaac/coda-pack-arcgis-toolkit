#!/bin/bash

# Create the log file directory if it doesn't exist
LOG_DIR="$1/.vscode/logs"  # Use first argument as workspace folder
LOG_FILE="${LOG_DIR}/find_files.log"
mkdir -p "$LOG_DIR"

# Function to log messages to the log file
log() {
  echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" >> "$LOG_FILE"
}

# Declare associative array for groups
declare -A groups

log "Starting script"
log "Workspace folder: $1"
log "Log directory: $LOG_DIR"

# Use find with -not -path to exclude patterns from .gitignore
find "$1" -type f \( -not -path "*/.*" $(git check-ignore -v --stdin | awk '{print "-not -path \""$4"\""}') \) -print0 | while IFS= read -r -d $'\0' file; do
  dir=$(dirname "$file")
  base=$(basename "$dir")

  log "Processing file: $file, subdirectory: $base"

  # Escape double quotes in file paths for JSON
  escaped_file=$(echo "$file" | sed 's/"/\\"/g')

  groups["$base"]+=("\"$escaped_file\" ")
done

echo "{"
first_group=true
for group in "${!groups[@]}"; do
  if [[ ! $first_group == true ]]; then
    echo ","
  fi
  first_group=false

  echo -n "  \"$group\": [ "
  first_file=true
  for file in ${groups["$group"]}; do
    if [[ ! $first_file == true ]]; then
      echo -n ", "
    fi
    first_file=false
    echo -n "$file"
  done
  echo "]"

  log "Group '$group' contains: ${groups[$group]}"
done
echo "}"

log "Finished script"
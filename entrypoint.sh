#!/bin/sh
find /usr/share/nginx/html/assets -name "*.js" -exec sed -i "s|__VITE_API_URL__|$VITE_API_URL|g" {} \;
exec nginx -g "daemon off;"

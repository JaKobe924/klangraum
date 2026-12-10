FROM nginx:stable-alpine

RUN apk add --no-cache jq && rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf.template /etc/nginx/klangraum.template
COPY site.conf.template /etc/nginx/klangraum-site.template
COPY run.sh /run.sh
COPY www /www
RUN chmod +x /run.sh

ENTRYPOINT []
CMD ["/run.sh"]

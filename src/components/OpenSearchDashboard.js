import React, { useState } from 'react';
import { ErrorState } from '@stssocialst-stp/fe-core';

/* eslint-disable */
function OpenSearchDashboard(props) {
  const [hasError, setHasError] = useState(false);
  const currentHostname = window.location.hostname;
  const openSearchBaseRootPath = process.env.OPENSEARCH_PROXY_ROOT ?? 'opensearch';
  const dashboardUrl = props.dashboardUrl;

  if (hasError || !dashboardUrl) {
    return (
      <ErrorState
        title="Dashboard indisponível"
        message="O servidor OpenSearch não está acessível neste ambiente."
        onRetry={() => setHasError(false)}
      />
    );
  }

  return (
    <iframe
      src={`https://${currentHostname}/${openSearchBaseRootPath}/${dashboardUrl}`}
      title="OpenSearch Dashboard"
      style={{ width: '100%', height: 'calc(100vh - 120px)', border: 'none' }}
      allow="same-origin allow-scripts"
      onError={() => setHasError(true)}
    />
  );
}

export default OpenSearchDashboard;

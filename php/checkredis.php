<?php

echo "<h2>Redis Extension Test</h2>";

if (class_exists("Redis")) {
    echo "✅ Redis extension loaded";
} else {
    echo "❌ Redis extension NOT loaded";
}

?>
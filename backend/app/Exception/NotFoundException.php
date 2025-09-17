<?php

namespace App\Exception;

use Exception;

class NotFoundException extends Exception
{
    protected $code = 404; // Mã trạng thái HTTP

    public function __construct($message = "Resource not found", $code = 404)
    {
        parent::__construct($message, $code);
    }
}

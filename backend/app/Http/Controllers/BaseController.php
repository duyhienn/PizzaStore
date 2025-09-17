<?php

namespace App\Http\Controllers;

class BaseController extends Controller
{
    public function sendResponse($result, $message, $statusCode)
    {
        $response = [
            'data' => $result,
            'message' => $message,
            'statusCode' => $statusCode,
        ];

        return response()->json($response, $statusCode);
    }

    public function sendError($error, $errorMessages = [], $statusCode = 404)
    {
        $response = [
            'message' => $error,
            'statusCode' => $statusCode,
        ];

        if (!empty($errorMessages)) {
            $response['data'] = $errorMessages;
        }

        return response()->json($response, $statusCode);
    }
}
